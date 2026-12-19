# ⚡ AetherFlow — Autonomous Cloud Architecture Studio & Isometric Diagramming Engine (`flow.netdev.be`)

[![Live Portal](https://img.shields.io/badge/Live_Portal-flow.netdev.be-2563eb?style=for-the-badge&logo=googlecloud&logoColor=white)](https://flow.netdev.be)
[![AI Engine](https://img.shields.io/badge/Reasoning_Engine-Gemini_Pro-8b5cf6?style=for-the-badge&logo=google&logoColor=white)](https://cloud.google.com/vertex-ai)
[![Edge Security](https://img.shields.io/badge/Edge_Security-Cloud_Armor_WAF_%2B_IAP-10b981?style=for-the-badge&logo=cloudflare&logoColor=white)](./terraform/domain_flow_netdev_be.tf)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC_BY--NC--SA_4.0-ef9421?style=for-the-badge&logo=creativecommons&logoColor=white)](./LICENSE.md)
[![EU Sovereign](https://img.shields.io/badge/Data_Residency-europe--west1_(EHDS)-0284c7?style=for-the-badge&logo=europeanunion&logoColor=white)](./docs/architecture.md)

**AetherFlow** (deployed live at **[https://flow.netdev.be](https://flow.netdev.be)**) is an **Autonomous Cloud Architecture Studio, Bidirectional Spec-to-Code Synthesis Engine, and Isometric Diagramming Monorepo** authored and maintained by **Jerome CG Paquay ([@jpaquay](https://github.com/jpaquay))**.

AetherFlow eliminates architecture diagram drift by unifying two tightly coupled planes in a single repository:
1. **Aether Designer Autonomous Studio & FastAPI Synthesis Engine (`backend/`, `aether_designer.html`, `terraform/`)**:
   - Python 3.12 + FastAPI v2.7 + Cloud Firestore + Vertex AI **Gemini Pro** reasoning engine (`agent_gateway.py`, `code_generator.py`, `firestore_repo.py`).
   - Takes any visual topology graph and synthesizes **Autonomous Technical Design Documents (TDDs)**, modular **Terraform IaC** (`main.tf`, `variables.tf`), hermetic **Cloud Build** pipelines (`cloudbuild.yaml`), **Makefiles**, and step-by-step **Codelabs** pinned to sovereign European infrastructure (`europe-west1`).
2. **Isometric Diagramming Monorepo (`packages/fossflow-lib`, `packages/fossflow-app`, `packages/fossflow-backend`)**:
   - Full React 19 / TypeScript / RSBuild Progressive Web App (PWA) extending **[FossFLOW](https://github.com/stan-smith/FossFLOW)** and **[Isoflow](https://github.com/markmanx/isoflow)** with compact LLM-native JSON schemas (cutting token usage by 70–90%), 9-language i18n support, and hardened loopback-proxied diagram persistence.

---

## 🏗️ End-to-End Architecture & Sovereign Deployment (`europe-west1`)

```mermaid
flowchart LR
    Architect["Architect / Reviewer"] -->|"HTTPS (TLS 1.3)"| GCLB["Global External HTTPS LB (flow.netdev.be)"]
    GCLB --> WAF["Cloud Armor WAF (OWASP CRS v3.3)"]
    WAF --> IAP["Identity-Aware Proxy (Zero-Trust Identity)"]
    IAP --> CloudRun["Cloud Run: aether-designer (YOUR_GCP_PROJECT_ID, europe-west1)"]

    subgraph "AetherFlow Dual-Plane Runtime"
        CloudRun --> FastAPI["FastAPI v2.7 Synthesis API (backend/main.py)"]
        FastAPI --> Studio["Aether Designer Studio (aether_designer.html) + FossFLOW PWA (packages/*)"]
        FastAPI --> AgentGW["AgentGateway (Gemini Pro TDD Synthesizer)"]
        FastAPI --> CodeGen["CodeGenerator (Terraform + CloudBuild + Makefile + Codelab)"]
        FastAPI --> Firestore["Cloud Firestore Catalog & Solutions Repo (europe-west1)"]
    end

    subgraph "Software Factory (YOUR_BUILD_FACTORY_PROJECT_ID)"
        CloudBuild["Cloud Build (E2_HIGHCPU_8)"] --> ArtifactReg["Artifact Registry (software-factory-repo)"]
        ArtifactReg --> CloudRun
    end
```

---

## 📚 Documentation Hub

| Document | Description |
| :--- | :--- |
| **[docs/ARCHITECTURE_REVIEW.md](./docs/ARCHITECTURE_REVIEW.md)** | Engineering, security (`SEC-01`, `BUG-01`, `DOC-01`), IaC state hygiene, and multi-agent audit report. |
| **[docs/architecture.md](./docs/architecture.md)** | Deep-dive system architecture, EU data residency invariants (`europe-west1`), threat model, and ADRs. |
| **[docs/deployment_codelab.lab.md](./docs/deployment_codelab.lab.md)** | Step-by-step DevSite codelab for deploying `aether-designer` to Cloud Run, GCLB, Cloud Armor, and IAP. |
| **[docs/user_guide.md](./docs/user_guide.md)** | Complete user manual for the Aether Designer Studio, SRE Cockpit, Catalog Drawer, and IaC Synthesizer. |
| **[LLM-GENERATION-GUIDE.md](./LLM-GENERATION-GUIDE.md)** | Compact JSON schema specification for generating isometric topologies with LLMs at 70–90% lower token cost. |
| **[SECURITY.md](./SECURITY.md)** | Security model, token authentication (`FOSSFLOW_TOKEN`), nginx loopback isolation, and IAP headers. |

---

## 🔌 Core Aether Designer API Endpoints (`backend/main.py`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/healthz` | Liveness & Firestore connectivity probe (`service: aether-designer`, `region: europe-west1`). |
| `GET` | `/api/v1/meta` | System version (`2.7.0`), build factory (`YOUR_BUILD_FACTORY_PROJECT_ID`), model (`gemini-2.5-pro`), & compliance flags (`EHDS_SOVEREIGN`, `ISO_27001`, `SLSA_LEVEL_3`). |
| `GET` | `/api/v1/auth/user` | Extracts verified Google Cloud IAP identity headers (`X-Goog-Authenticated-User-Email`). |
| `GET / POST` | `/api/v1/catalog/components` | List or register certified GCP/EHDS architecture building blocks in Firestore. |
| `GET / POST` | `/api/v1/solutions` | Persist and retrieve versioned multi-tier architecture topology graphs. |
| `POST` | `/api/v1/synthesize/tdd` | Invokes **Gemini Pro** (`AgentGateway`) to synthesize a complete Technical Design Document (TDD). |
| `POST` | `/api/v1/synthesize/artifacts` | Invokes `CodeGenerator` to emit production Terraform (`main.tf`, `variables.tf`), `cloudbuild.yaml`, `Makefile`, and Codelab markdown. |

---

## 🚀 Quickstart & Local Development

### Option 1: Aether Designer Studio & FastAPI Synthesis Backend (`backend/`)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

# Run backend unit & synthesis tests
pytest backend/tests

# Launch FastAPI + Aether Designer Studio on http://localhost:8080
uvicorn backend.main:app --reload --port 8080
```

### Option 2: Isometric Diagramming Monorepo (`packages/*`)
```bash
# Install monorepo workspaces (Node.js 22+)
npm install

# Build the core isometric library
npm run build:lib

# Start the React 19 PWA dev server on http://localhost:3000
npm run dev

# Run workspace unit & backend security regression tests
npm test
```

### Option 3: Hermetic Cloud Build & Cloud Run Deployment
```bash
# Build & push container image to Artifact Registry in YOUR_BUILD_FACTORY_PROJECT_ID
gcloud builds submit --config backend/cloudbuild.yaml .

# Provision GCLB, Managed SSL Cert, Cloud Armor WAF & Serverless NEG for flow.netdev.be
cd terraform
terraform init
terraform apply
```

---

## 🙏 Credits & Open-Source Attributions

**AetherFlow (`flow.netdev.be`)** is authored and maintained by **Jerome CG Paquay ([@jpaquay](https://github.com/jpaquay))** and gratefully acknowledges the open-source projects and standards it builds upon:

- **[Stan Smith (`@stan-smith`) — FossFLOW](https://github.com/stan-smith/FossFLOW)** — Creator of the upstream open-source **FossFLOW** isometric diagramming Progressive Web App and storage backend (`packages/fossflow-app`, `packages/fossflow-lib`, `packages/fossflow-backend`), licensed under the MIT License.
- **[Mark Manx (`@markmanx`) — Isoflow & Isopacks](https://github.com/markmanx/isoflow)** — Creator of the foundational isometric rendering engine and `@isoflow/isopacks` icon library (~1,062 cloud/network SVGs), licensed under the MIT License.
- **Google Cloud & Vertex AI** — Powered by **Vertex AI Gemini Pro**, **Cloud Run**, **Cloud Firestore**, **Global External HTTPS Load Balancing**, **Cloud Armor WAF (OWASP CRS v3.3)**, **Identity-Aware Proxy (IAP)**, **Cloud Build**, and **Artifact Registry**.

---

## 📜 License (`CC BY-NC-SA 4.0`)

The **AetherFlow** architecture studio, multi-agent synthesis engine, Terraform modules, codelabs, and documentation authored by **Jerome CG Paquay (`@jpaquay`)** are licensed under the **[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License (`CC BY-NC-SA 4.0`)](./LICENSE.md)**.

Upstream isometric diagramming packages under `packages/*` retain their original **[MIT License](./LICENSE.md)** notices copyright **Stan Smith (`@stan-smith`)** and **Mark Manx (`@markmanx`)**. See [`LICENSE`](./LICENSE.md) for the complete dual-license text and attribution requirements.

---

## 🤝 Contributing

Contributions are welcome! Please read **[CONTRIBUTING.md](./CONTRIBUTING.md)** for instructions on running both the Python FastAPI synthesis backend (`backend/`) and the React/TypeScript monorepo (`packages/*`), extending building block templates, maintaining EU data residency (`europe-west1`), and submitting pull requests under `CC BY-NC-SA 4.0`.

<!-- BEGIN_FOOTER -->
---
*Built with ❤️ by the Agentic Platform Team at ⚡[web3.netdev.be](https://web3.netdev.be/)⚡*
<!-- END_FOOTER -->
