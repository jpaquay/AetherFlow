"""
Unit, Integration, and Security Regression Tests for Aether Designer FastAPI Backend
Tests endpoints for:
- Healthcheck, Metadata & Baseline Security Headers
- Fail-Closed IAP Authentication & Optional Bearer Auth Gate
- Solutions & Components Catalog CRUD + Firestore Path-Injection Rejection
- AEP Runtime Gateway / TDD Synthesis & Topology Bounds
- Asynchronous Correctness Validation
- Building Block (BB) Code Synthesis Engine & IaC Injection Rejection
"""

import os
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import main as backend_main
from backend.main import app, _rate_buckets, IAP_CERTS_URL, IAP_ISSUER
from backend.code_generator import CodeGenerator
from backend.firestore_repo import _validate_doc_id

client = TestClient(app)


def test_healthz_and_security_headers():
    response = client.get("/healthz")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "aether-designer"
    assert data["region"] == "europe-west1"
    assert data["model"] == "gemini-2.5-pro"
    assert response.headers.get("x-content-type-options") == "nosniff"
    assert response.headers.get("x-frame-options") == "DENY"
    assert "frame-ancestors 'none'" in response.headers.get("content-security-policy", "")
    assert "strict-transport-security" in response.headers


def test_index_security_headers():
    res = client.get("/")
    assert res.status_code == 200
    assert res.headers.get("x-frame-options") == "DENY"
    assert "object-src 'none'" in res.headers.get("content-security-policy", "")


def test_metadata():
    response = client.get("/api/v1/meta")
    assert response.status_code == 200
    data = response.json()
    assert data["target_project"] == "YOUR_GCP_PROJECT_ID"
    assert data["build_factory"] == "YOUR_BUILD_FACTORY_PROJECT_ID"
    assert "EHDS_SOVEREIGN" in data["compliance"]


def test_auth_user_endpoint_fail_closed():
    res = client.get("/api/v1/auth/user")
    assert res.status_code == 200
    data = res.json()
    assert data["email"] == "anonymous"
    assert data["authenticated"] is False
    assert "switch_url" in data

    # Spoofed IAP headers without cryptographic verification MUST be rejected (fail-closed)
    spoofed_headers = {
        "X-Goog-Authenticated-User-Email": "accounts.google.com:attacker@example.com",
        "X-Goog-Authenticated-User-Id": "accounts.google.com:123456789",
        "X-Goog-IAP-JWT-Assertion": "forged.jwt.token",
    }
    res_spoof = client.get("/api/v1/auth/user", headers=spoofed_headers)
    assert res_spoof.status_code == 200
    data_spoof = res_spoof.json()
    assert data_spoof["authenticated"] is False
    assert data_spoof["email"] == "anonymous"


def test_iap_jwt_issuer_verification():
    audience = "/projects/123456789/global/backendServices/987654321"
    payload = {"topology_graph": {"nodes": [], "connections": []}}
    os.environ["IAP_AUDIENCE"] = audience
    try:
        # Wrong issuer MUST fail closed for both /auth/user and protected write routes
        for bad_iss in ("https://accounts.google.com", "https://evil.example", "", None):
            claims = {"email": "alice@example.com", "sub": "sub-123"}
            if bad_iss is not None:
                claims["iss"] = bad_iss
            with patch.object(backend_main.google_id_token, "verify_token", return_value=claims) as mock_verify:
                res_user = client.get(
                    "/api/v1/auth/user",
                    headers={"X-Goog-IAP-JWT-Assertion": "signed.jwt.badiss"},
                )
                assert res_user.status_code == 200
                assert res_user.json()["authenticated"] is False
                assert res_user.json()["email"] == "anonymous"

                res_write = client.post(
                    "/api/v1/validate",
                    json=payload,
                    headers={"X-Goog-IAP-JWT-Assertion": "signed.jwt.badiss"},
                )
                assert res_write.status_code == 401
                assert mock_verify.call_args.kwargs["audience"] == audience
                assert mock_verify.call_args.kwargs["certs_url"] == IAP_CERTS_URL

        # Valid Cloud IAP issuer passes both /auth/user and protected write routes
        valid_claims = {
            "iss": IAP_ISSUER,
            "email": "alice@example.com",
            "sub": "sub-123",
        }
        with patch.object(backend_main.google_id_token, "verify_token", return_value=valid_claims):
            res_user = client.get(
                "/api/v1/auth/user",
                headers={"X-Goog-IAP-JWT-Assertion": "signed.jwt.valid"},
            )
            assert res_user.status_code == 200
            body = res_user.json()
            assert body["authenticated"] is True
            assert body["email"] == "alice@example.com"
            assert body["id"] == "sub-123"

            res_write = client.post(
                "/api/v1/validate",
                json=payload,
                headers={"X-Goog-IAP-JWT-Assertion": "signed.jwt.valid"},
            )
            assert res_write.status_code == 200
    finally:
        os.environ.pop("IAP_AUDIENCE", None)


def test_write_auth_gate_when_token_configured():
    os.environ["AETHER_API_TOKEN"] = "test-secret-token-xyz"
    try:
        payload = {"topology_graph": {"nodes": [], "connections": []}}
        res_unauth = client.post("/api/v1/validate", json=payload)
        assert res_unauth.status_code == 401

        res_wrong = client.post(
            "/api/v1/validate",
            json=payload,
            headers={"Authorization": "Bearer wrong-token"},
        )
        assert res_wrong.status_code == 401

        res_ok = client.post(
            "/api/v1/validate",
            json=payload,
            headers={"Authorization": "Bearer test-secret-token-xyz"},
        )
        assert res_ok.status_code == 200
    finally:
        os.environ.pop("AETHER_API_TOKEN", None)


def test_solutions_crud():
    new_solution = {
        "solution_id": "test_sol_001",
        "title": "Test RAG Solution",
        "description": "Integration test solution blueprint",
        "author": "Jerome Paquay",
        "target_project": "YOUR_GCP_PROJECT_ID",
        "region": "europe-west1",
        "topology_graph": {
            "nodes": [
                {"id": "n1", "type": "cloud_run", "x": 100, "y": 100, "vars": {"service_name": "test-svc"}}
            ],
            "connections": [],
        },
        "compliance_flags": ["EHDS_COMPLIANT"],
    }
    create_res = client.post("/api/v1/solutions", json=new_solution)
    assert create_res.status_code == 201
    assert create_res.json()["solution_id"] == "test_sol_001"

    get_res = client.get("/api/v1/solutions/test_sol_001")
    assert get_res.status_code == 200
    assert get_res.json()["title"] == "Test RAG Solution"

    list_res = client.get("/api/v1/solutions")
    assert list_res.status_code == 200
    assert any(s["solution_id"] == "test_sol_001" for s in list_res.json())

    del_res = client.delete("/api/v1/solutions/test_sol_001")
    assert del_res.status_code == 200

    get_after_del = client.get("/api/v1/solutions/test_sol_001")
    assert get_after_del.status_code == 404


def test_firestore_path_injection_rejected():
    bad_ids = ["../other_col/doc", "a/b", "__reserved__", ".hidden", "x" * 100]
    for bad in bad_ids:
        try:
            _validate_doc_id(bad)
            raise AssertionError(f"Expected ValueError for {bad!r}")
        except ValueError:
            pass

    res = client.post(
        "/api/v1/solutions",
        json={
            "solution_id": "../pwned",
            "title": "Bad",
            "description": "Bad ID",
            "topology_graph": {"nodes": [], "connections": []},
        },
    )
    assert res.status_code == 422

    res_get = client.get("/api/v1/solutions/..%2Fsecret")
    assert res_get.status_code in (400, 404, 422)


def test_components_crud():
    new_comp = {
        "component_id": "custom_spanner_graph",
        "title": "Cloud Spanner Graph",
        "category": "database",
        "badge": "Graph DB",
        "icon": "icon-db",
        "terraform_resource": "google_spanner_instance",
        "region_certified": "europe-west1",
        "default_variables": {"nodes": "1", "processing_units": "100"},
    }
    create_res = client.post("/api/v1/components", json=new_comp)
    assert create_res.status_code == 201
    assert create_res.json()["component_id"] == "custom_spanner_graph"

    list_res = client.get("/api/v1/components")
    assert list_res.status_code == 200
    assert any(c["component_id"] == "custom_spanner_graph" for c in list_res.json())

    del_res = client.delete("/api/v1/components/custom_spanner_graph")
    assert del_res.status_code == 200


def test_agent_tdd_synthesis():
    sample_topology = {
        "nodes": [
            {"id": "n1", "type": "cloud_armor", "x": 60, "y": 140, "vars": {"policy_name": "edge-waf"}},
            {"id": "n2", "type": "cloud_run", "x": 320, "y": 140, "vars": {"service_name": "gateway-api"}},
            {"id": "n4", "type": "vertex_gemini", "x": 580, "y": 240, "vars": {"model_name": "gemini-2.5-pro"}},
        ],
        "connections": [
            {"id": "w1", "from": "n1", "to": "n2", "label": "HTTPS / WAF Clean", "protocol": "TLS 1.3"},
            {"id": "w2", "from": "n2", "to": "n4", "label": "Prompt Engine", "protocol": "gRPC / Gemini Pro"},
        ],
    }

    res = client.post("/api/v1/synthesize/tdd", json={"topology_graph": sample_topology})
    assert res.status_code == 200
    data = res.json()
    assert "SPEC-AEP" in data["spec_id"]
    assert data["model_version"] == "gemini-2.5-pro"
    assert data["confidence_score"] >= 0.95
    assert data["target_project"] == "YOUR_GCP_PROJECT_ID"


def test_async_validation():
    sample_topology = {
        "nodes": [{"id": "n1", "type": "cloud_run"}],
        "connections": [],
    }
    res = client.post("/api/v1/validate", json={"topology_graph": sample_topology})
    assert res.status_code == 200
    data = res.json()
    assert data["confidence_rating"] in ["HIGH", "ADVISORY"]
    assert len(data["checkers"]) == 6


def test_code_artifacts_synthesis_and_injection_guard():
    sample_topology = {
        "nodes": [{"id": "n1", "type": "cloud_run"}],
        "connections": [],
    }
    res = client.post("/api/v1/synthesize/artifacts", json={"topology_graph": sample_topology})
    assert res.status_code == 200
    data = res.json()
    assert "terraform_main" in data
    assert "YOUR_GCP_PROJECT_ID" in data["terraform_main"]
    assert "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER" in data["terraform_main"]
    assert "sqli-v33-stable" in data["terraform_main"]
    assert "cloudbuild_yaml" in data
    assert "--no-allow-unauthenticated" in data["cloudbuild_yaml"]
    assert "--allow-unauthenticated" not in data["cloudbuild_yaml"]
    assert "${PROJECT_ID}" in data["cloudbuild_yaml"]
    assert "makefile" in data
    assert "codelab_markdown" in data

    # Reject HCL / shell injection in project_id or region
    for bad_proj in ['proj"; rm -rf /', "proj\nresource {}", "$(whoami)"]:
        try:
            CodeGenerator(project_id=bad_proj, region="europe-west1")
            raise AssertionError(f"Expected ValueError for project_id={bad_proj!r}")
        except ValueError:
            pass
    try:
        CodeGenerator(project_id="valid-proj", region="europe-west1; id")
        raise AssertionError("Expected ValueError for malicious region")
    except ValueError:
        pass


def test_topology_bounds_rejected():
    oversized = {"nodes": [{"id": f"n{i}"} for i in range(250)], "connections": []}
    res = client.post("/api/v1/validate", json={"topology_graph": oversized})
    assert res.status_code == 422
    _rate_buckets.clear()
