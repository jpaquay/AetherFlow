# Contributing to AetherFlow (`flow.netdev.be`)

Thank you for your interest in contributing to **AetherFlow** (`https://flow.netdev.be`), authored and maintained by **Jerome CG Paquay (`@jpaquay`)**!

**AetherFlow** bridges two complementary engineering subsystems:
1. **Aether Designer Autonomous Studio & FastAPI Synthesis Engine (`backend/`, `aether_designer.html`, `terraform/`)**:
   - Python 3.12 + FastAPI v2.7 + Cloud Firestore + Vertex AI **Gemini Pro** TDD & Infrastructure-as-Code synthesis engine (`agent_gateway.py`, `code_generator.py`, `firestore_repo.py`).
   - Protected in production on **`https://flow.netdev.be`** (`YOUR_GCP_PROJECT_ID` / `europe-west1`) by Global External HTTPS Load Balancing, Google-managed TLS 1.3 certificates, Cloud Armor OWASP CRS v3.3 WAF rules, and Identity-Aware Proxy (IAP).
2. **Isometric Diagramming Monorepo (`packages/fossflow-lib`, `packages/fossflow-app`, `packages/fossflow-backend`)**:
   - TypeScript / React 19 / RSBuild / Webpack monorepo forked from [Stan Smith's FossFLOW](https://github.com/stan-smith/FossFLOW) and [Mark Manx's Isoflow](https://github.com/markmanx/isoflow).

---

## 📜 Licensing & ShareAlike Agreement (`CC BY-NC-SA 4.0`)

By submitting a pull request, architecture template, synthesis building block, or documentation update to this repository, you agree that your contribution is licensed under the **[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (`CC BY-NC-SA 4.0`)](./LICENSE.md)** license (while keeping changes inside `packages/*` compatible with upstream MIT merges where applicable).

---

## 🛠️ Development Environment Setup

### 1. Aether Designer FastAPI Backend (`backend/`)
```bash
# Create and activate a Python 3.12 virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install backend dependencies
pip install -r backend/requirements.txt

# Run the backend pytest test suite
pytest backend/tests

# Start the FastAPI server locally on http://localhost:8080
uvicorn backend.main:app --reload --port 8080
```

### 2. Isometric Diagramming Monorepo (`packages/*`)
```bash
# Ensure Node.js 22+ is active
nvm use 22

# Install workspace dependencies
npm install

# Build the core isometric library first
npm run build:lib

# Start the React 19 PWA dev server on http://localhost:3000
npm run dev

# Run workspace unit & security regression tests
npm test
```

---

## 🧩 Extending AetherFlow Building Blocks & Agents

1. **Adding a New Architecture Building Block (`backend/main.py` & `backend/firestore_repo.py`)**:
   - Register the component schema (`component_id`, `title`, `category`, `badge`, `terraform_resource`, `region_certified = "europe-west1"`, `default_variables`) via `POST /api/v1/catalog/components` or seed defaults in `FirestoreRepository`.
2. **Extending Multi-Agent Reasoning (`backend/agent_gateway.py`)**:
   - Extend `AgentGateway.synthesize_tdd()` or validation routines while keeping all Vertex AI calls pinned to sovereign European endpoints (`REGION = "europe-west1"`).
3. **Extending Synthesized Terraform / CI Templates (`backend/code_generator.py`)**:
   - Update `CodeGenerator.generate_terraform_main()`, `generate_cloudbuild()`, `generate_makefile()`, or `generate_codelab()` to emit new hermetic infrastructure modules.

---

## 🛡️ Mandatory Security & Infrastructure Guardrails

1. **Zero Tracked Terraform State or Secrets**:
   - **Never** commit Terraform state files, `.terraform/` provider binaries, `.env`, or GCP service account keys to Git. Remote state belongs exclusively in Google Cloud Storage (`gs://<project>-terraform-state-europe-west1`).
2. **EU Data Residency & Sovereignty (`europe-west1`)**:
   - All Cloud Run services, Firestore databases, Artifact Registry repositories, and Vertex AI model invocations must remain pinned to `europe-west1`.
3. **Zero-Trust Edge Enforcement (`flow.netdev.be`)**:
   - Never bypass Identity-Aware Proxy (`X-Goog-Authenticated-User-Email` / JWT verification) or Cloud Armor WAF policies on public ingress routes.
