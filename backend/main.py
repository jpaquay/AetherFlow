"""
Aether Designer — Production FastAPI Cloud Run Application
Target Project: YOUR_GCP_PROJECT_ID | Build Factory: YOUR_BUILD_FACTORY_PROJECT_ID | Region: europe-west1
Model: Google Gemini Pro
Integrated with:
- Cloud Firestore (catalog_components & catalog_solutions)
- AEP Runtime Gateway (Gemini Pro multi-agent dispatch)
- Building Block (BB) Code Synthesis Engine (Terraform, Cloud Build, Makefile)
"""

import hmac
import logging
import os
import time
from typing import Dict, Any, List, Optional, Tuple
from fastapi import Depends, FastAPI, HTTPException, Path, Request, status
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from pydantic import BaseModel, Field, field_validator

from backend.firestore_repo import FirestoreRepository
from backend.agent_gateway import AgentGateway
from backend.code_generator import CodeGenerator

try:
    from google.auth.transport import requests as google_auth_requests
    from google.oauth2 import id_token as google_id_token
except ImportError:
    google_auth_requests = None
    google_id_token = None

logger = logging.getLogger("aether.api")

PROJECT_ID = os.environ.get("PROJECT_ID", "YOUR_GCP_PROJECT_ID")
BUILD_FACTORY_PROJECT_ID = os.environ.get("BUILD_FACTORY_PROJECT_ID", "YOUR_BUILD_FACTORY_PROJECT_ID")
REGION = os.environ.get("REGION", "europe-west1")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-pro")

IAP_CERTS_URL = "https://www.gstatic.com/iap/verify/public_key-jwk"
IAP_ISSUER = "https://cloud.google.com/iap"
ID_PATTERN = r"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$"
REGION_PATTERN = r"^[a-z]+-[a-z0-9]+[0-9]$"
TF_RESOURCE_PATTERN = r"^[a-z][a-z0-9_]{0,99}$"

MAX_BODY_BYTES = int(os.environ.get("MAX_BODY_BYTES", str(1024 * 1024)))
RATE_LIMIT_WINDOW_SEC = int(os.environ.get("RATE_LIMIT_WINDOW_SEC", "60"))
RATE_LIMIT_MAX = int(os.environ.get("RATE_LIMIT_MAX", "120"))
MAX_RATE_BUCKETS = 10_000
MAX_TOPOLOGY_NODES = 200
MAX_TOPOLOGY_CONNECTIONS = 500

STUDIO_CSP = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline'; "
    "style-src 'self' 'unsafe-inline'; "
    "img-src 'self' https://netdev.be data:; "
    "font-src 'self' data:; "
    "connect-src 'self'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "form-action 'self'; "
    "frame-ancestors 'none'"
)
API_CSP = "default-src 'none'; frame-ancestors 'none'"

app = FastAPI(
    title="Aether Designer API",
    version="2.7.0",
    description="Autonomous Cloud Architecture Studio with Dynamic Catalog, Multi-Agent Correctness, and IaC Synthesis",
)

# Initialize core services
repo = FirestoreRepository(project_id=PROJECT_ID)
gateway = AgentGateway(project_id=PROJECT_ID)
generator = CodeGenerator(project_id=PROJECT_ID, region=REGION)

# In-memory fixed-window rate limiter buckets: client_key -> (window_start, count)
_rate_buckets: Dict[str, Tuple[float, int]] = {}


def _prune_rate_buckets(now: float) -> None:
    cutoff = now - RATE_LIMIT_WINDOW_SEC
    expired = [k for k, (start, _) in _rate_buckets.items() if start < cutoff]
    for k in expired:
        _rate_buckets.pop(k, None)
    if len(_rate_buckets) >= MAX_RATE_BUCKETS:
        _rate_buckets.clear()


@app.middleware("http")
async def security_and_limits_middleware(request: Request, call_next):
    # 1. Body size guard on write methods
    if request.method in ("POST", "PUT", "PATCH"):
        content_length = request.headers.get("content-length")
        if content_length is not None:
            try:
                if int(content_length) > MAX_BODY_BYTES:
                    return JSONResponse(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        content={"detail": "Request payload too large"},
                    )
            except ValueError:
                return JSONResponse(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    content={"detail": "Invalid Content-Length header"},
                )

    # 2. Fixed-window rate limiter for API routes
    if request.url.path.startswith("/api/"):
        now = time.monotonic()
        client_key = request.client.host if request.client else "unknown"
        if len(_rate_buckets) >= MAX_RATE_BUCKETS:
            _prune_rate_buckets(now)
        start, count = _rate_buckets.get(client_key, (now, 0))
        if now - start >= RATE_LIMIT_WINDOW_SEC:
            start, count = now, 0
        count += 1
        _rate_buckets[client_key] = (start, count)
        if count > RATE_LIMIT_MAX:
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={"detail": "Too many requests"},
                headers={"Retry-After": str(RATE_LIMIT_WINDOW_SEC)},
            )

    response = await call_next(request)

    # 3. Baseline security headers on every response
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = (
        "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    )
    response.headers["Cross-Origin-Opener-Policy"] = "same-origin"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload"

    if request.url.path.startswith("/api/") or request.url.path == "/healthz":
        response.headers["Content-Security-Policy"] = API_CSP
        response.headers["Cache-Control"] = "no-store"
    else:
        response.headers["Content-Security-Policy"] = STUDIO_CSP

    return response


def _verify_iap_identity(request: Request) -> Tuple[str, str, bool]:
    """
    Verify Google Cloud Identity-Aware Proxy (IAP) identity.
    Fail-closed: never trusts client-supplied X-Goog-Authenticated-User-* headers
    without cryptographic verification against IAP_AUDIENCE (unless explicitly opted
    into ALLOW_UNVERIFIED_IAP_HEADERS=true in a trusted local dev harness).
    """
    iap_jwt = request.headers.get("X-Goog-IAP-JWT-Assertion", "").strip()
    iap_audience = os.environ.get("IAP_AUDIENCE", "").strip()

    if iap_audience:
        if not iap_jwt or google_id_token is None or google_auth_requests is None:
            return ("anonymous", "", False)
        try:
            decoded = google_id_token.verify_token(
                iap_jwt,
                google_auth_requests.Request(),
                audience=iap_audience,
                certs_url=IAP_CERTS_URL,
            )
            if decoded.get("iss") != IAP_ISSUER:
                logger.warning("IAP JWT rejected: unexpected issuer %r", decoded.get("iss"))
                return ("anonymous", "", False)
            email = str(decoded.get("email", "")).strip()
            sub = str(decoded.get("sub", "")).strip()
            if email:
                return (email, sub, True)
        except Exception as exc:
            logger.warning("IAP JWT verification failed: %s", exc)
        return ("anonymous", "", False)

    if os.environ.get("ALLOW_UNVERIFIED_IAP_HEADERS", "").lower() == "true":
        raw_email = request.headers.get("X-Goog-Authenticated-User-Email", "").strip()
        user_id = request.headers.get("X-Goog-Authenticated-User-Id", "").strip()
        if raw_email:
            email = raw_email.split(":")[-1] if ":" in raw_email else raw_email
            return (email, user_id, True)

    return ("anonymous", "", False)


def require_write_auth(request: Request) -> None:
    """
    Protect state-mutating and compute endpoints when IAP_AUDIENCE or AETHER_API_TOKEN
    is configured. Uses constant-time token comparison.
    """
    api_token = os.environ.get("AETHER_API_TOKEN", "").strip()
    iap_audience = os.environ.get("IAP_AUDIENCE", "").strip()

    if not api_token and not iap_audience:
        return

    if api_token:
        auth_header = request.headers.get("Authorization", "")
        presented = auth_header[7:] if auth_header.startswith("Bearer ") else ""
        if presented and hmac.compare_digest(presented.encode("utf-8"), api_token.encode("utf-8")):
            return

    if iap_audience:
        _, _, ok = _verify_iap_identity(request)
        if ok:
            return

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Authentication required",
        headers={"WWW-Authenticate": "Bearer"},
    )


def _validate_topology_graph(value: Dict[str, Any]) -> Dict[str, Any]:
    if not isinstance(value, dict):
        raise ValueError("topology_graph must be a JSON object")
    nodes = value.get("nodes", [])
    connections = value.get("connections", [])
    if not isinstance(nodes, list) or len(nodes) > MAX_TOPOLOGY_NODES:
        raise ValueError(f"topology_graph.nodes must be a list with at most {MAX_TOPOLOGY_NODES} entries")
    if not isinstance(connections, list) or len(connections) > MAX_TOPOLOGY_CONNECTIONS:
        raise ValueError(f"topology_graph.connections must be a list with at most {MAX_TOPOLOGY_CONNECTIONS} entries")
    if not all(isinstance(n, dict) for n in nodes):
        raise ValueError("Every entry in topology_graph.nodes must be an object")
    if not all(isinstance(c, dict) for c in connections):
        raise ValueError("Every entry in topology_graph.connections must be an object")
    return value


# --- Pydantic Data Models ---
class ComponentModel(BaseModel):
    component_id: str = Field(..., pattern=ID_PATTERN)
    title: str = Field(..., min_length=1, max_length=120)
    category: str = Field(..., min_length=1, max_length=64)
    badge: str = Field(..., min_length=1, max_length=64)
    icon: Optional[str] = Field(default="icon-ai", max_length=64)
    terraform_resource: str = Field(..., pattern=TF_RESOURCE_PATTERN)
    region_certified: str = Field(default="europe-west1", pattern=REGION_PATTERN)
    default_variables: Dict[str, Any] = Field(default_factory=dict)
    updated_at: Optional[str] = Field(default=None, max_length=64)

    @field_validator("default_variables")
    @classmethod
    def check_default_variables(cls, v: Dict[str, Any]) -> Dict[str, Any]:
        if len(v) > 50:
            raise ValueError("default_variables cannot exceed 50 entries")
        return v


class SolutionModel(BaseModel):
    solution_id: str = Field(..., pattern=ID_PATTERN)
    title: str = Field(..., min_length=1, max_length=160)
    description: str = Field(..., min_length=1, max_length=2000)
    author: str = Field(default="Jerome Paquay", max_length=120)
    target_project: str = Field(default="YOUR_GCP_PROJECT_ID", max_length=64)
    region: str = Field(default="europe-west1", pattern=REGION_PATTERN)
    topology_graph: Dict[str, Any]
    compliance_flags: List[str] = Field(default_factory=lambda: ["EHDS_COMPLIANT", "ZERO_TRUST"], max_length=20)
    updated_at: Optional[str] = Field(default=None, max_length=64)

    @field_validator("topology_graph")
    @classmethod
    def check_topology(cls, v: Dict[str, Any]) -> Dict[str, Any]:
        return _validate_topology_graph(v)


class SynthesizeTDDRequest(BaseModel):
    topology_graph: Dict[str, Any]
    prompt_context: Optional[str] = Field(default=None, max_length=4000)

    @field_validator("topology_graph")
    @classmethod
    def check_topology(cls, v: Dict[str, Any]) -> Dict[str, Any]:
        return _validate_topology_graph(v)


class SynthesizeArtifactsRequest(BaseModel):
    topology_graph: Dict[str, Any]

    @field_validator("topology_graph")
    @classmethod
    def check_topology(cls, v: Dict[str, Any]) -> Dict[str, Any]:
        return _validate_topology_graph(v)


# --- Health & Metadata Endpoints ---
@app.get("/healthz", status_code=status.HTTP_200_OK)
async def health_check():
    return {
        "status": "healthy",
        "service": "aether-designer",
        "project": PROJECT_ID,
        "region": REGION,
        "model": GEMINI_MODEL,
        "firestore_connected": repo.client is not None,
    }


@app.get("/api/v1/meta")
async def get_metadata():
    return {
        "system": "Aether Designer (AEP Studio)",
        "version": "2.7.0",
        "target_project": PROJECT_ID,
        "build_factory": BUILD_FACTORY_PROJECT_ID,
        "region": REGION,
        "model": GEMINI_MODEL,
        "compliance": ["EHDS_SOVEREIGN", "ISO_27001", "SLSA_LEVEL_3"],
    }


# --- Static Frontend Serving ---
@app.get("/", include_in_schema=False)
async def serve_index():
    index_path = os.path.join(os.path.dirname(__file__), "..", "aether_designer.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "Aether Designer Backend Ready"}


@app.get("/favicon.svg", include_in_schema=False)
@app.get("/favicon.ico", include_in_schema=False)
async def serve_favicon():
    favicon_path = os.path.join(os.path.dirname(__file__), "favicon.svg")
    if os.path.exists(favicon_path):
        return FileResponse(favicon_path, media_type="image/svg+xml")
    root_favicon = os.path.join(os.path.dirname(__file__), "..", "favicon.svg")
    if os.path.exists(root_favicon):
        return FileResponse(root_favicon, media_type="image/svg+xml")
    raise HTTPException(status_code=404, detail="Favicon not found")


# --- Step 1 / 5: Authentication & User Session Management ---
@app.get("/api/v1/auth/user")
async def get_current_user(request: Request):
    """
    Returns the cryptographically verified user identity from Google Cloud IAP.
    """
    email, user_id, is_authenticated = _verify_iap_identity(request)
    return {
        "email": email,
        "id": user_id,
        "authenticated": is_authenticated,
        "switch_url": (
            "/_gcp_iap/clear_login_cookie?return_url="
            "https%3A%2F%2Faccounts.google.com%2FAccountChooser%3Fcontinue%3Dhttps%253A%252F%252Fflow.netdev.be%252F"
        ),
    }


@app.get("/api/v1/auth/logout", include_in_schema=False)
async def logout_user():
    """
    Clears the Google IAP session cookie and redirects the browser to the Account Chooser.
    """
    target = "/_gcp_iap/clear_login_cookie?return_url=https%3A%2F%2Faccounts.google.com%2FAccountChooser%3Fcontinue%3Dhttps%253A%252F%252Fflow.netdev.be%252F"
    return RedirectResponse(url=target)


# --- Step 3 / 5: Solutions Catalog Management ---
@app.get("/api/v1/solutions", response_model=List[SolutionModel])
async def list_solutions():
    return await repo.list_solutions()


@app.post(
    "/api/v1/solutions",
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_write_auth)],
)
async def save_solution(solution: SolutionModel):
    data = solution.model_dump()
    sol_id = await repo.save_solution(data)
    return {"status": "saved", "solution_id": sol_id}


@app.get("/api/v1/solutions/{solution_id}")
async def get_solution(solution_id: str = Path(..., pattern=ID_PATTERN)):
    sol = await repo.get_solution(solution_id)
    if not sol:
        raise HTTPException(status_code=404, detail="Solution not found")
    return sol


@app.delete(
    "/api/v1/solutions/{solution_id}",
    dependencies=[Depends(require_write_auth)],
)
async def delete_solution(solution_id: str = Path(..., pattern=ID_PATTERN)):
    success = await repo.delete_solution(solution_id)
    if not success:
        raise HTTPException(status_code=404, detail="Solution not found or already deleted")
    return {"status": "deleted", "solution_id": solution_id}


# --- Step 3 / 5: Components Catalog Management ---
@app.get("/api/v1/components", response_model=List[ComponentModel])
async def list_components():
    return await repo.list_components()


@app.post(
    "/api/v1/components",
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_write_auth)],
)
async def save_component(component: ComponentModel):
    comp_id = await repo.save_component(component.model_dump())
    return {"status": "saved", "component_id": comp_id}


@app.delete(
    "/api/v1/components/{component_id}",
    dependencies=[Depends(require_write_auth)],
)
async def delete_component(component_id: str = Path(..., pattern=ID_PATTERN)):
    success = await repo.delete_component(component_id)
    if not success:
        raise HTTPException(status_code=404, detail="Component not found or already deleted")
    return {"status": "deleted", "component_id": component_id}


# --- Step 6: AEP Runtime Gateway & Gemini Pro Synthesis ---
@app.post("/api/v1/synthesize/tdd", dependencies=[Depends(require_write_auth)])
async def synthesize_tdd(request: SynthesizeTDDRequest):
    """
    Invokes agent.aether.tdd-synthesizer using Gemini Pro
    """
    return await gateway.synthesize_tdd(request.topology_graph, request.prompt_context)


@app.post("/api/v1/validate", dependencies=[Depends(require_write_auth)])
async def validate_topology(request: SynthesizeTDDRequest):
    """
    Runs multi-agent asynchronous correctness audit (VAL-01 to VAL-06)
    """
    return await gateway.run_async_validation(request.topology_graph)


@app.post("/api/v1/synthesize/artifacts", dependencies=[Depends(require_write_auth)])
async def synthesize_artifacts(request: SynthesizeArtifactsRequest):
    """
    Synthesizes production Terraform IaC, cloudbuild.yaml, Makefile, and Codelab
    """
    return generator.generate_all(request.topology_graph)
