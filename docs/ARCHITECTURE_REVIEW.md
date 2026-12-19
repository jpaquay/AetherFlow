# Architecture, Security & Infrastructure Review — AetherFlow (`flow.netdev.be`)

> **Review Date:** September 19, 2026
> **Author & Maintainer:** Jerome CG Paquay (`@jpaquay`)
> **Production Domain:** `https://flow.netdev.be` (GCP Project: `YOUR_GCP_PROJECT_ID` | Software Factory: `YOUR_BUILD_FACTORY_PROJECT_ID` | Region: `europe-west1`)
> **Repository:** `https://github.com/jpaquay/AetherFlow` (formerly `jpaquay/FossFLOW`)
> **License:** Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`) + Preserved Upstream MIT Notices

---

## 1. Executive Summary

**AetherFlow** (`https://flow.netdev.be`) solves architectural drift by treating architecture diagrams as **machine-readable, bidirectional specifications** rather than static pictures:
- **Forward Path (Prose / Spec → Isometric & Topology Graph)**: Language models emit compact 4-key JSON topologies (`title`, `items`, `positions`, `connections`) rendered by the React 19 / Isoflow canvas (`packages/*` & `aether_designer.html`), reducing token footprint by 70–90%.
- **Reverse Path (Topology Graph → Autonomous TDD & Production IaC)**: The Python FastAPI backend (`backend/`) invokes **Gemini Pro** (`agent_gateway.py`) and the deterministic Building Block Code Generator (`code_generator.py`) to synthesize Technical Design Documents (TDDs), modular Terraform (`main.tf`, `variables.tf`), hermetic `cloudbuild.yaml` pipelines, `Makefile` targets, and DevSite-ready Codelabs.

---

## 2. End-to-End Architecture & Security Perimeter

```mermaid
flowchart TD
    User["Architect / Engineer Browser"] -->|"HTTPS (TLS 1.3)"| GCLB["Global External HTTPS Load Balancer (flow.netdev.be)"]
    GCLB --> Armor["Cloud Armor Edge WAF (OWASP CRS v3.3)"]
    Armor --> IAP["Identity-Aware Proxy (Zero-Trust Identity Verification)"]
    IAP --> NEG["Serverless NEG (europe-west1)"]

    subgraph "Cloud Run Runtime (YOUR_GCP_PROJECT_ID, europe-west1)"
        NEG --> FastAPI["FastAPI v2.7 Backend (backend/main.py)"]
        FastAPI --> UI["Aether Designer Studio (aether_designer.html) + FossFLOW PWA (packages/*)"]
        FastAPI --> Gateway["AgentGateway (agent_gateway.py)"]
        FastAPI --> CodeGen["CodeGenerator (code_generator.py)"]
        FastAPI --> Repo["FirestoreRepository (firestore_repo.py)"]
    end

    Gateway --> Vertex["Vertex AI Gemini Pro (europe-west1)"]
    Repo --> Firestore["Cloud Firestore Native (europe-west1)"]

    subgraph "Software Factory (YOUR_BUILD_FACTORY_PROJECT_ID)"
        CB["Cloud Build (E2_HIGHCPU_8)"] --> AR["Artifact Registry (software-factory-repo)"]
        AR --> FastAPI
    end
```

---

## 3. Audit Findings & Remediation Matrix

| ID | Severity | Location | Finding Description | Status / Remediation |
| :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | **HIGH** | `terraform/` local state & provider cache | Live Terraform state files and binary provider plugins (`terraform-provider-google`) were previously tracked in Git index. | **REMEDIATED**: Untracked all state files and `.terraform/` provider binaries (`git rm -rf --cached`) and hardened [.gitignore](../.gitignore) with Terraform state and provider ignore rules. |
| **BUG-01** | **HIGH** | [backend/cloudbuild.yaml](../backend/cloudbuild.yaml#L6-L10) | Invalid YAML sequence indentation on lines 7–8 (`- '--cache-from'` indented at 4 spaces inside a 6-space sequence) and unqualified image reference (`--cache-from latest` instead of full Artifact Registry URI). | **REMEDIATED**: Fixed YAML sequence alignment and qualified `--cache-from europe-west1-docker.pkg.dev/${PROJECT_ID}/software-factory-repo/aether-designer:latest`. |
| **DOC-01** | **MEDIUM** | [README.md](../README.md), [LICENSE.md](../LICENSE.md), [CONTRIBUTING.md](../CONTRIBUTING.md) | Root documentation and license files still reflected unmodified upstream `stan-smith/FossFLOW` copy, omitting the entire Aether Designer FastAPI synthesis engine, Terraform GCLB/WAF/IAP infrastructure, and `CC BY-SA 4.0` licensing by **Jerome CG Paquay (`@jpaquay`)**. | **REMEDIATED**: Authored comprehensive root `README.md`, `LICENSE.md` (`CC BY-SA 4.0` + preserved upstream MIT notices), and `CONTRIBUTING.md`, while preserving deep-dive manuals in [docs/architecture.md](architecture.md), [docs/deployment_codelab.lab.md](deployment_codelab.lab.md), and [docs/user_guide.md](user_guide.md). |
