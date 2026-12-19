# FossFLOW — Architecture

| Field | Value |
| --- | --- |
| System | FossFLOW / Aether Designer (`fossflow-monorepo` v1.9.2) |
| Owner | Jerome Paquay — Customer Engineer Manager, EMEA HCLS |
| Status | draft |
| Last reviewed | 2026-09-10 |
| Organization | `example.com` (`YOUR_ORG_ID`) |
| Primary project | `YOUR_GCP_PROJECT_ID` (TODO(verify) project number) |
| Build/release project | `YOUR_BUILD_FACTORY_PROJECT_ID` (`YOUR_FACTORY_PROJECT_NUMBER`) |
| Primary region | `europe-west1` |
| Data classification | internal — architecture topologies only, no personal data |

---

## 1. Context

### 1.1 Business problem

Architecture diagrams rot. Not gradually — they rot the moment the estate
changes, because the diagram lives in a drawing tool and the estate lives in
Terraform, and nothing connects the two. The cost is not aesthetic: an
architecture review conducted against a stale picture reaches conclusions
about a system that no longer exists. In a regulated setting, where the
diagram is often the artefact a reviewer actually reads, that is a
compliance problem wearing a graphic-design costume.

FossFLOW attacks this by making the diagram a **small, machine-writable
document** rather than a canvas. A diagram is four JSON keys: a title, a
list of items, a list of positions, a list of connections. That is compact
enough for a language model to emit reliably from a prose description of an
architecture, which collapses the cost of redrawing to near zero — and a
diagram that is cheap to regenerate is a diagram that stays true. The Aether
Designer closes the loop from the other end: it takes the same topology
graph and synthesises Terraform, Cloud Build config and a codelab from it,
so the picture and the infrastructure descend from one source.

### 1.2 Stakeholders

| Stakeholder | Organisation | Interest | Decision rights |
| --- | --- | --- | --- |
| Jerome Paquay | Google Cloud, EMEA HCLS | Executive-grade artefacts for customer engagements; spec-to-code as a demonstrable capability | Approves architecture and roadmap |
| stan-smith (upstream) | FossFLOW OSS | Health of the upstream editor and `fossflow` npm library | Approves upstream merges; not bound by this document |
| Customer architects | Smals, VIB, UZ Leuven, EC DIGIT, Prinses Máxima | Diagrams they can trust and regenerate themselves | Consulted |
| Platform engineering | Google Cloud | Cloud Run and edge posture consistency with the rest of the estate | Approves deployment topology |

### 1.3 Position in the estate

This repository is a **fork of the upstream FossFLOW OSS project**,
maintained as a monorepo and extended with an Aether-specific FastAPI
backend and a GCP deployment. It sits at the presentation end of the Aether
Agentic Engineering Platform: AEP reasons about topologies, FossFLOW renders
them, and the Aether Designer backend turns them back into infrastructure
code.

- **Upstream systems it consumes**: `github.com/stan-smith/FossFLOW`
  (editor); `@isoflow/isopacks` (icon packs, ~1,062 SVGs); Vertex AI
  (reasoning core); Cloud Firestore (topology catalogue).
- **Downstream consumers**: customer-facing decks and codelabs; the AEP
  documentation set; any repository that commits an exported diagram
  alongside its code.
- **Shared platform services it relies on**: Artifact Registry
  `software-factory-repo` in `YOUR_BUILD_FACTORY_PROJECT_ID`; Cloud Build in the same
  project; the `netdev.be` DNS zone.
- **Explicitly out of scope**: multi-user collaborative editing (there is no
  per-user model anywhere in the stack); diagram version control beyond the
  optional Git backup in `fossflow-backend`; rendering formats other than
  PNG from the editor; anything that would require this fork to diverge
  irreconcilably from upstream.

### 1.4 Constraints and drivers

| Driver | Type | Consequence for the design |
| --- | --- | --- |
| Data residency for EMEA health customers | regulatory | Every component pinned to `europe-west1`, including the Firestore database whose location is immutable after creation |
| Diagrams are demonstrated to customers, not just used internally | timeline | Cloud Run runs with `min-instances=1`; a cold start during a live demo is not acceptable |
| Public internet exposure at `flow.netdev.be` | regulatory / security | Cloud Armor OWASP CRS v3.3 in front of the service; the `run.app` URL must not be a bypass |
| This is a fork, not a rewrite | skills | Aether extensions live in `backend/` and root-level assets, keeping `packages/` mergeable with upstream |
| LLM token budget for spec generation | cost | The compact format exists precisely to cut ~70–90% of tokens versus the full model JSON |

---

## 2. Functional view

### 2.1 Actors

| Actor | Type | What they do | Volume |
| --- | --- | --- | --- |
| Architect | human | Draws or edits a diagram in the browser; imports a generated spec; exports PNG or JSON | tens of sessions/day |
| Spec-generating LLM | agent | Emits compact-format JSON from a prose architecture description, using `LLM-GENERATION-GUIDE.md` as its contract | on demand |
| Aether synthesis agents | agent | `topology-parser`, `tdd-synthesizer`, `iac-generator`, `mcp-validator` — turn a topology graph into a TDD and IaC | on demand |
| Reader of the artefact | human | Looks at the exported PNG in a deck or document; never touches the tool | hundreds/week |

### 2.2 Capabilities

| # | Capability | Description | Actor served | Criticality |
| --- | --- | --- | --- | --- |
| C1 | Author a diagram | Place items on an isometric tile grid, connect and annotate them | Architect | must-have |
| C2 | Ingest a generated spec | Detect and rehydrate compact-format JSON, resolving icons against the loaded packs | LLM, Architect | must-have |
| C3 | Render the isometric scene | Project the tile model into the 2.5D canvas | Architect | must-have |
| C4 | Export | PNG image at chosen scale; full JSON for the record; compact JSON for round-tripping through a model | Architect | must-have |
| C5 | Persist a topology | Store solutions and components so a diagram survives the browser | Architect | should-have |
| C6 | Synthesise code from topology | Generate Terraform, `cloudbuild.yaml`, Makefile and a codelab from the graph | Architect | should-have |

### 2.3 Functional diagram

**Question this diagram answers:** how does an architecture description
become a picture, and how does the same graph become infrastructure code?

```mermaid
flowchart LR
    classDef gcpService fill:#E0F2FE,stroke:#0369A1,stroke-width:1.5px,color:#0F172A
    classDef dataStore fill:#F1F5F9,stroke:#334155,stroke-width:1.5px,color:#0F172A
    classDef agent fill:#BAE6FD,stroke:#075985,stroke-width:1.5px,color:#0F172A
    classDef userActor fill:#FFFFFF,stroke:#0F172A,stroke-width:1.5px,color:#0F172A
    classDef externalSystem fill:#E2E8F0,stroke:#475569,stroke-width:1.5px,color:#0F172A,stroke-dasharray:4 3
    classDef highlight fill:#FEF3C7,stroke:#A16207,stroke-width:2.5px,color:#78350F

    architect["Architect"]
    llm{{"Spec-generating LLM"}}

    spec["Author compact spec"]
    ingest["Validate and rehydrate"]
    model["Diagram model — items, views, icons"]
    render["Render isometric scene"]
    export["Export PNG or JSON"]

    catalogue[("Topology catalogue")]
    synth["Synthesise IaC and TDD"]
    deck["Deck or document"]

    architect --> spec
    llm --> spec
    spec ==> ingest
    ingest ==> model
    model ==> render
    render ==> export
    export --> deck
    architect --> render
    model --> catalogue
    catalogue --> synth
    synth -.->|"Terraform and codelab"| architect

    class spec,ingest,render,export gcpService
    class synth agent
    class model,catalogue dataStore
    class architect userActor
    class llm,deck externalSystem
    class ingest highlight
```

The gold node is the ingest-and-validate step, and it is gold on purpose.
Everything upstream of it is cheap and regenerable; everything downstream
depends on the model being well-formed. `MainMenu.tsx` treats an imported
diagram as **untrusted input** — a shareable artefact someone else may have
authored — parsing it defensively and surfacing a readable error rather than
letting a malformed file take the editor down. That validation boundary is
the load-bearing part of the whole spec-to-code idea.

### 2.4 Isometric output versus flowchart — a deliberate split

There is an obvious irony in documenting a diagramming tool with diagrams
drawn by a different tool. It is worth being explicit about why, because the
answer is a design decision rather than an oversight.

The two outputs answer different questions and have different lifecycles:

| | FossFLOW isometric | Mermaid flowchart |
| --- | --- | --- |
| **Question answered** | *What exists, and how is it arranged?* | *What happens, and in what order?* |
| **Layout** | Authored — tile coordinates are part of the content | Delegated to the renderer |
| **Artefact** | Binary PNG, or a hand-tuned SVG | Text, inside the Markdown file |
| **Reviewable in a pull request** | No — a diff of a PNG tells you nothing | Yes — the diff is the change |
| **Audience** | Executive, customer, slide | Engineer, repository, review |
| **Regeneration cost** | Near zero from a compact spec, then manual tuning | Zero — it is source |

Both are in this repository, and both are correct.
`aether_deployed_architecture.svg` is the artefact you put in front of a
customer: it has presence, zones read as places, and the estate looks like a
thing rather than a graph. The diagrams in §2.3 and §3.3 are the artefacts
that live in Git, get reviewed, and are expected to be edited by whoever
next changes the system.

The house rule that follows: **Mermaid in the repository, isometric in the
deck.** Do not try to make one do the other's job — a Mermaid diagram
tortured into looking impressive is unreadable, and an isometric PNG in a
pull request is a binary blob nobody can review.

---

## 3. Technical view

### 3.1 Component inventory

The monorepo declares `"workspaces": ["packages/*"]` in the root
`package.json`, giving three npm packages, plus a Python backend that sits
outside the workspace set.

| Component | GCP service | Runtime / version | Project | Region | Notes |
| --- | --- | --- | --- | --- | --- |
| `fossflow-lib` | — | React 19, TypeScript 5.9, Zustand; built with Webpack to CommonJS2 | — | — | Published to npm as `fossflow`; the editor engine |
| `fossflow-app` | — | React 19 PWA, built with rsbuild | — | — | Consumes `fossflow-lib`; service worker for offline use |
| `fossflow-backend` | — | Node 22, Express 4 ES modules, no build step | — | — | Optional filesystem storage; 5 endpoints under `/api/` |
| SPA container | Cloud Run or local | `node:22.20-alpine`, nginx + Node | — | — | Root `Dockerfile`, multi-stage from `node:22.20-bookworm` |
| Aether Designer | Cloud Run | Python 3.11, FastAPI + Uvicorn, port 8080 | `YOUR_GCP_PROJECT_ID` | `europe-west1` | `backend/Dockerfile`; 2 vCPU, 4 Gi, min 1 — TODO(verify) |
| Topology catalogue | Firestore Native | — | `YOUR_GCP_PROJECT_ID` | `europe-west1` | `catalog_solutions`, `catalog_components`, `validation_audits` |
| Reasoning core | Vertex AI | `GEMINI_MODEL`, default `gemini-2.5-pro` | `YOUR_GCP_PROJECT_ID` | `europe-west1` | TODO(verify) model availability |
| Edge WAF | Cloud Armor | Policy `aether-edge-security` | `YOUR_GCP_PROJECT_ID` | global | OWASP CRS v3.3 + adaptive L7 DDoS |
| Ingress | Global external HTTPS LB | Managed TLS 1.3 certificate | `YOUR_GCP_PROJECT_ID` | global | `flow.netdev.be`, 80→443 redirect |
| Image build | Cloud Build | `E2_HIGHCPU_8`, `CLOUD_LOGGING_ONLY` | `YOUR_BUILD_FACTORY_PROJECT_ID` | `europe-west1` | `backend/cloudbuild.yaml` |
| Image store | Artifact Registry | `software-factory-repo` | `YOUR_BUILD_FACTORY_PROJECT_ID` | `europe-west1` | Tags `v2.7.0` and `latest` |

Two separate container images exist in this repository and they are easy to
confuse:

- **Root `Dockerfile`** builds the upstream SPA — nginx serving the rsbuild
  output, with `fossflow-backend` on loopback:3001 behind an `/api/` proxy.
  Verified in CI on branch pushes and published to GHCR
  (`ghcr.io/jpaquay/aetherflow`) on version tags by `.github/workflows/docker.yml`.
- **`backend/Dockerfile`** builds the Aether Designer — FastAPI serving
  `aether_designer.html` at `/` and the synthesis API under `/api/v1/`.
  This is what `backend/cloudbuild.yaml` builds and what Cloud Run runs.

They are not versions of each other. See TODO(verify) V1.

### 3.2 Networking

| Aspect | Decision |
| --- | --- |
| VPC model | None. Cloud Run runs without a VPC connector; there is no private backend to reach |
| Ingress | Global external Application Load Balancer, Google-managed TLS 1.3 certificate `flow-netdev-be-cert`, Cloud Armor policy `aether-edge-security`, serverless NEG `aether-designer-neg` into `europe-west1` |
| HTTP handling | Port 80 listener redirects 301 to HTTPS via `flow-netdev-be-http-redirect-map` |
| Backend timeout | 30 s (`google_compute_backend_service.flow_backend`) |
| CDN | Disabled — content is dynamic and the app is small |
| Egress | Default Cloud Run egress to Google APIs; no Cloud NAT, no static IPs |
| Direct `run.app` access | Must be restricted to `internal-and-cloud-load-balancing`, otherwise the WAF is bypassable — TODO(verify) V2 |
| Local container | Only port 80 published; `BIND_HOST=127.0.0.1` keeps the storage API on loopback behind nginx |

### 3.3 Technical diagram

**Question this diagram answers:** which project owns which resource, and
what is the path from a commit to a request being served?

```mermaid
flowchart TB
    classDef gcpService fill:#E0F2FE,stroke:#0369A1,stroke-width:1.5px,color:#0F172A
    classDef dataStore fill:#F1F5F9,stroke:#334155,stroke-width:1.5px,color:#0F172A
    classDef agent fill:#BAE6FD,stroke:#075985,stroke-width:1.5px,color:#0F172A
    classDef externalSystem fill:#E2E8F0,stroke:#475569,stroke-width:1.5px,color:#0F172A,stroke-dasharray:4 3
    classDef userActor fill:#FFFFFF,stroke:#0F172A,stroke-width:1.5px,color:#0F172A
    classDef cicd fill:#E2E8F0,stroke:#0369A1,stroke-width:1.5px,color:#0F172A
    classDef danger fill:#FEE2E2,stroke:#B91C1C,stroke-width:1.5px,color:#7F1D1D
    classDef securityBoundary fill:#F8FAFC,stroke:#475569,stroke-width:1.5px,color:#0F172A,stroke-dasharray:6 4
    classDef highlight fill:#FEF3C7,stroke:#A16207,stroke-width:2.5px,color:#78350F

    architect["Architect browser"]
    attacker{{"OWASP payload"}}

    subgraph factory["YOUR_BUILD_FACTORY_PROJECT_ID — YOUR_FACTORY_PROJECT_NUMBER"]
        build["Cloud Build — E2_HIGHCPU_8"]
        ar["Artifact Registry — software-factory-repo"]
    end

    subgraph edge["Global edge — YOUR_GCP_PROJECT_ID"]
        dns["Cloud DNS — netdev.be"]
        lb["HTTPS LB — flow.netdev.be, TLS 1.3"]
        armor["Cloud Armor — aether-edge-security"]
        neg["Serverless NEG — aether-designer-neg"]
    end

    subgraph runtime["YOUR_GCP_PROJECT_ID — europe-west1"]
        run["Cloud Run — aether-designer"]
        fs[("Firestore — catalog collections")]
        vertex["Vertex AI reasoning core"]
        kms["Cloud KMS — aether-hcls-ring"]
    end

    architect --> dns
    dns --> lb
    lb ==>|"HTTPS 443"| armor
    attacker --x armor
    armor ==> neg
    neg ==> run
    run -->|"ADC"| fs
    run -.->|"agent dispatch"| vertex
    fs -.-> kms
    build --> ar
    ar ==>|"deploy by digest"| run

    class dns,lb,armor,neg,kms gcpService
    class run highlight
    class fs dataStore
    class vertex agent
    class build,ar cicd
    class architect userActor
    class attacker danger
    class factory,edge,runtime securityBoundary
```

The two-project split is the point of the diagram. `YOUR_BUILD_FACTORY_PROJECT_ID` holds
write access to the registry and no rights on the runtime;
`YOUR_GCP_PROJECT_ID` pulls by digest and never builds. The `--x` terminator on
the OWASP payload is the negative test from
[`deployment_codelab.lab.md`](./deployment_codelab.lab.md) §7.3, and it is
drawn because it is verified, not because it is aspirational.

---

## 4. Data flow

### 4.1 Data classification

| Data set | Classification | Contains personal data | Special category (GDPR Art. 9) | Retention |
| --- | --- | --- | --- | --- |
| Diagram models — items, positions, connectors | internal | no | no | Indefinite; user-deleted |
| `catalog_solutions` — topology graphs | internal | no | no | Indefinite |
| `catalog_components` — GCP building blocks | internal | no | no | Indefinite |
| `validation_audits` — agent confidence logs | internal | no | no | TODO(verify) |
| Browser autosave and `localStorage` | internal | no | no | Until browser storage cleared |
| Request logs | internal | IP address in LB logs | no | Project log retention default |

Diagram content is architecture metadata: service names, regions, resource
identifiers. That is **internal, not health data**, and this system is not
in scope for the special-category handling that governs the rest of the HCLS
estate. It is worth saying explicitly, because "runs in the EMEA HCLS
context" is not the same as "processes patient data", and conflating the two
leads to controls in the wrong place.

One caveat that is not theoretical: a topology diagram of a customer's
production estate is commercially sensitive and enumerates their attack
surface. Treat exported artefacts accordingly even though the classification
is only *internal*.

### 4.2 Flows

| # | From | To | Payload | Channel | Encryption | Residency |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Architect browser | Cloud Run `aether-designer` | Canvas UI request, topology JSON | HTTPS / TLS 1.3 via global LB | in transit | `europe-west1` |
| F2 | Cloud Run | Firestore | Solutions and components documents | Google internal, ADC-authenticated | at rest, CMEK — TODO(verify) | `europe-west1` |
| F3 | Cloud Run | Vertex AI | Topology graph plus prompt context | Google internal | in transit | `europe-west1` — TODO(verify) |
| F4 | Cloud Build | Artifact Registry | Container image | Google internal | at rest | `europe-west1` |
| F5 | Artifact Registry | Cloud Run | Image pull by digest, cross-project | Google internal | at rest | `europe-west1` |
| F6 | Browser | Browser storage | Autosave every 5 s, saved diagrams | Local | none | Client device |
| F7 | Architect | Local filesystem | Exported PNG / JSON / compact JSON | Local download | none | Client device |

F6 and F7 leave the platform's control entirely. That is by design — the
editor is offline-capable — but it means residency guarantees stop at the
browser. Say so when a customer asks.

### 4.3 Residency and sovereignty statement

- All primary storage and compute is pinned to `europe-west1` (Belgium):
  Cloud Run, Firestore, Artifact Registry, Cloud Build, and the Vertex AI
  endpoint configuration.
- The Firestore database location is **immutable after creation**. It is
  established once in
  [`deployment_codelab.lab.md`](./deployment_codelab.lab.md) §4.1 and cannot
  be corrected later without a migration.
- The load balancer, the global anycast address, the managed certificate and
  the Cloud Armor policy are **global resources by construction**. Their
  control plane is not regional; the traffic they front terminates in
  `europe-west1`.
- Vertex AI regionality is asserted by configuration
  (`REGION=europe-west1`), not yet verified against the model endpoint
  actually used. This is the residency claim most worth checking — see
  TODO(verify) V4.

### 4.4 Deletion and subject rights

No personal data is stored, so there are no data-subject requests to serve
against the catalogue. Deletion paths that do exist:

- `DELETE /api/v1/solutions/{id}` and `DELETE /api/v1/components/{id}` on
  the Aether Designer.
- `DELETE /api/diagrams/:id` on `fossflow-backend`.
- Browser storage: cleared by the user, or by the *Clear the canvas* menu
  action for the current model.

---

## 5. Security posture

### 5.1 Identity and access

- **End users are unauthenticated at the application layer.** There is no
  login on the FossFLOW editor and no per-user model anywhere in the stack.
  `backend/main.py` exposes `/api/v1/auth/user` and
  `/api/v1/auth/logout`, which read identity from proxy-supplied headers —
  that is IAP-shaped, but IAP is not provisioned by this repository's
  Terraform. TODO(verify) V3.
- **Cloud Run runtime identity** should be a dedicated service account with
  `roles/datastore.user` and `roles/aiplatform.user` and nothing else. The
  codelab creates `aether-run` for exactly this reason; the default
  Compute Engine service account carries `roles/editor` and must not be used.
- **Cross-project pull** is an explicit
  `roles/artifactregistry.reader` grant to the runtime project's serverless
  robot on the factory's repository — the minimum that makes the split work.

### 5.2 Secrets

There are no application secrets in the deployed Aether Designer. Firestore
and Vertex AI are reached with Application Default Credentials; nothing is
read from Secret Manager. The one credential in the system is
`FOSSFLOW_TOKEN` in the *local* storage backend, which is only relevant if
`BIND_HOST` is changed from `127.0.0.1` to `0.0.0.0`.

`.env.example` documents the contract; no `.env` is committed.

### 5.3 Network boundaries

Three boundaries, in order of how much they matter:

1. **Cloud Armor at the edge** — the only thing between the public internet
   and the service. Six rules: rate-based ban, SQLi, XSS, RCE, scanner
   detection, default allow, plus adaptive layer-7 DDoS defence.
2. **Cloud Run ingress restriction** — `internal-and-cloud-load-balancing`.
   Without it the `run.app` URL reaches the service directly and boundary 1
   is decorative. This is the single highest-value check in the whole
   posture, which is why the codelab tests it explicitly.
3. **Loopback binding in the local container** — `BIND_HOST=127.0.0.1`
   keeps the unauthenticated storage API reachable only through nginx.

The nginx config also ships a genuinely restrictive Content-Security-Policy:
`default-src 'self'`, `object-src 'none'`, `base-uri 'none'`,
`frame-ancestors 'none'`, plus `nosniff`, `no-referrer`, `X-Frame-Options:
DENY` and a `Permissions-Policy` disabling geolocation, camera, microphone
and topics. `img-src` permits `data:` and `blob:` because icons are stored
as data URLs and image export renders through a blob — a documented,
necessary relaxation rather than an oversight.

### 5.4 Data protection

- In transit: TLS 1.3 at the load balancer with a Google-managed
  certificate, restricted cipher policy, and automatic 80→443 redirect.
- At rest: Google-managed encryption by default. The deployed topology
  records a CMEK key ring `aether-hcls-ring` with key `cmek-primary-key` on
  a 90-day rotation, but no Terraform in this repository provisions it.
  TODO(verify) V5.

### 5.5 Supply chain

- The root `Dockerfile` pins `node:22.20-bookworm` and `node:22.20-alpine`
  by minor version, with an in-file note that a digest pin is the stronger
  option. `backend/Dockerfile` pins `python:3.11-slim`, which is looser.
- The build is hermetic in the sense that matters most: backend production
  dependencies are resolved at **build** time into `/backend-deps`, so the
  running container never contacts the npm registry.
- npm dependencies are installed with `npm ci` against a committed
  `package-lock.json`.
- The deployed topology claims SLSA Level 3 with Trivy scanning and Cosign
  keyless signing, and `/api/v1/meta` returns
  `["EHDS_SOVEREIGN", "ISO_27001", "SLSA_LEVEL_3"]`. **Neither is
  substantiated by `backend/cloudbuild.yaml`**, which has exactly two steps:
  docker build and docker push. There is no scan step, no signing step and
  no attestation. That gap is the most important finding in this document —
  TODO(verify) V6.
- `.github/workflows/security.yml` and `test.yml` run in
  GitHub Actions on the upstream path. They do not gate the Cloud Build
  pipeline.

### 5.6 Detection and response

Cloud Armor logs denied requests, and adaptive protection is set to
`STANDARD` rule visibility so detections are attributable. Cloud Build logs
to Cloud Logging only. Beyond that there is no alerting policy, no uptime
check and no on-call path defined for this service — appropriate for a demo
platform, and a gap if it ever fronts a customer commitment.
`scripts/verify_edge_security.sh` is the manual substitute: run it after
every change to the edge.

---

## 6. Cost notes

### 6.1 Cost drivers

| Driver | Why it costs | Behaviour |
| --- | --- | --- |
| Cloud Run `min-instances=1` | 2 vCPU and 4 Gi held warm continuously | Fixed, 24×7, independent of traffic |
| Global forwarding rules and anycast address | Billed per rule per hour plus the reserved IP | Fixed, and survives deleting the service |
| Vertex AI calls | Per-token on synthesis and validation | Variable, bursty, driven by demo activity |
| Firestore | Document reads/writes and storage | Negligible at this document count |
| Cloud Build | `E2_HIGHCPU_8` build minutes | Per build; a few minutes each |
| Artifact Registry | Image storage | Small, grows with retained tags |

### 6.2 Levers, ranked by effort

1. **Set `min-instances=0`** outside demo periods. Removes the dominant
   fixed cost at the price of a cold start — acceptable for internal use,
   not during a customer session.
2. **Tear the edge down between engagements.** The forwarding rules and
   global address bill continuously; `terraform destroy` removes all eleven
   resources and `terraform apply` restores them in about three minutes,
   though the managed certificate then needs to reprovision.
3. **Prune Artifact Registry tags.** Cheap to do, small return.
4. **Cache synthesis results** in `catalog_solutions` rather than
   re-invoking Vertex AI for an unchanged topology. Real engineering work,
   worthwhile only if usage grows.

### 6.3 Cost guardrails in place

None currently — no budget alert, no `max-instances` recorded on the live
service, no quota override. TODO(verify) V7. At minimum, a project-level
budget alert on `YOUR_GCP_PROJECT_ID` and an explicit `--max-instances` would
bound the two ways this can surprise you.

---

## 7. Scaling limits

### 7.1 First bottleneck

**The browser, not the backend.** The isometric renderer keeps the whole
model in React state and re-renders scene layers on interaction. Past a few
hundred items the canvas becomes sluggish on a laptop long before Cloud Run
notices any load. `FOSSFLOW_TODO.md` is explicit that most performance
gripes trace to the underlying isoflow library rather than to this fork.

This is the right bottleneck to have. A diagram with several hundred nodes
has already failed as a diagram — the house Mermaid convention caps a
readable diagram at 18 nodes for the same reason. The tool becoming
unpleasant at that scale is a feature complaining loudly.

### 7.2 Known ceilings

| Ceiling | Value | Current | Hard? |
| --- | --- | --- | --- |
| Readable diagram size | ~100 items before the canvas degrades | tens | no |
| Backend request body | 10 MB, in both `fossflow-backend` and `nginx.conf` | far below | yes, configurable |
| LB backend timeout | 30 s | synthesis is the only long call | yes, configurable |
| Cloud Run request timeout | Cloud Run default | not overridden | no |
| Firestore document size | 1 MiB per document | far below | yes |
| Concurrent editors on one diagram | 1 — no locking, no merge, last write wins | 1 | yes, by design |
| Icon packs in memory | ~1,062 base64 SVGs, ~2.4 MB if all loaded | subset | no |

The concurrency ceiling deserves emphasis: `fossflow-backend` has no
locking. Two people editing the same stored diagram will silently overwrite
each other. Collaborative editing is out of scope (§1.3), so this is a
documented limitation rather than a defect — but it must be documented,
because it fails quietly.

### 7.3 What we do when we hit it

Split the diagram. The same advice the Mermaid house standard gives: one
context diagram plus one detail diagram per boundary, cross-referenced.
Scaling the renderer to carry a diagram nobody can read is solving the wrong
problem.

### 7.4 Non-functional targets

| Target | Value | Basis |
| --- | --- | --- |
| Cold start | None during demos | `min-instances=1` |
| Edge availability | Inherited from the global LB and Cloud Run SLAs | No independent SLO defined |
| Import robustness | A malformed diagram file never crashes the editor | Enforced by `parseModelFile` and `isModelShaped` |
| Offline authoring | Full editor functionality with no network | Service worker; PWA |
| Spec generation token cost | 70–90% below full model JSON | Compact format, per `LLM-GENERATION-GUIDE.md` |

---

## 8. Decisions & trade-offs

| # | Decision | Alternative considered | Why | Cost of the choice | Status | Date |
| --- | --- | --- | --- | --- | --- | --- |
| ADR-001 | Maintain a fork of upstream FossFLOW rather than a rewrite | Build an isometric renderer from scratch | Upstream solves the hard rendering problem; the differentiator is the spec-to-code layer | Must stay mergeable with upstream; Aether code confined to `backend/` and root assets | accepted | 2026-09-10 |
| ADR-002 | Region pinned to `europe-west1` | Multi-region EU | Data residency and latency for EMEA customers; org standard | Single-region failure domain; Firestore location immutable | accepted | 2026-09-10 |
| ADR-003 | A compact, lossy JSON format alongside the full model | Have models emit the full model JSON | 70–90% token reduction; far fewer invalid generations | Compact export drops colours and connector routing — full JSON is the record | accepted | 2026-09-10 |
| ADR-004 | Build in `YOUR_BUILD_FACTORY_PROJECT_ID`, run in `YOUR_GCP_PROJECT_ID` | Single project, `gcloud run deploy --source` | Factory holds registry write and no runtime rights; deploys are by digest | Extra IAM grant and a cross-project dependency to maintain | accepted | 2026-09-10 |
| ADR-005 | Cloud Armor at a global LB rather than Cloud Run auth alone | `--allow-unauthenticated` with app-level checks | OWASP CRS, rate limiting and a managed certificate on our own domain, with no app code | Eleven extra billable resources; the ingress restriction must be verified or the WAF is bypassable | accepted | 2026-09-10 |
| ADR-006 | Two container images in one repository | Merge the SPA and the Aether backend into one image | Keeps the upstream image publishable to Docker Hub unchanged | Genuinely confusing; requires §3.1 to spell out which is which | accepted | 2026-09-10 |
| ADR-007 | Terraform manages the edge only, not the Cloud Run service | Manage the service in Terraform too | Kept the edge change cycle independent of deploys | The deploy step exists in no repository file — the codelab has to reconstruct it | **revisit** | 2026-09-10 |

ADR-007 is the one to reopen. A serverless NEG that hardcodes
`service = "aether-designer"` against a service nothing in the repository
creates is a dangling reference. Either bring the service into Terraform or
add a deploy script; the current state means the single most important
command in the deployment is documented nowhere but this documentation set.

---

## 9. TODO(verify)

| # | Claim | Where it appears | How to verify | Owner |
| --- | --- | --- | --- | --- |
| V1 | `flow.netdev.be` serves the Aether Designer image, not the upstream SPA image | §3.1 | `gcloud run services describe aether-designer --region=europe-west1 --format='value(spec.template.spec.containers[0].image)'` | Jerome Paquay |
| V2 | Cloud Run ingress is `internal-and-cloud-load-balancing`, so the `run.app` URL is not a WAF bypass | §3.2, §5.3 | `gcloud run services describe aether-designer --region=europe-west1 --format='value(metadata.annotations."run.googleapis.com/ingress")'`, then curl the direct URL | Jerome Paquay |
| V3 | End-user authentication — whether IAP or another proxy fronts the service, given `/api/v1/auth/user` reads proxy headers | §5.1 | Inspect the backend service for an IAP block; `backend/main.py` and `terraform/domain_flow_netdev_be.tf` both ignore IAP changes | Jerome Paquay |
| V4 | Vertex AI calls are served from `europe-west1`, and `gemini-2.5-pro` resolves there | §3.1, §4.3 | `gcloud ai models list --region=europe-west1`; check `/healthz` reports the model in use | Jerome Paquay |
| V5 | CMEK key ring `aether-hcls-ring` / key `cmek-primary-key` exists and is applied to Firestore | §5.4 | `gcloud kms keys list --keyring=aether-hcls-ring --location=europe-west1`; confirm Firestore CMEK config | Jerome Paquay |
| V6 | SLSA Level 3, Trivy scanning and Cosign signing — claimed by `/api/v1/meta` and the SVG, absent from `backend/cloudbuild.yaml` | §5.5 | Read `backend/cloudbuild.yaml`; either add the steps or remove the claim | Jerome Paquay |
| V7 | Cost figures and guardrails — no measured cost, no budget alert, no recorded `max-instances` | §6 | Billing export for `YOUR_GCP_PROJECT_ID`; `gcloud billing budgets list` | Jerome Paquay |
| V8 | `YOUR_GCP_PROJECT_ID` project number, and whether `YOUR_PROJECT_NUMBER` in the recorded `run.app` URL is it | Header, §4 | `gcloud projects describe YOUR_GCP_PROJECT_ID --format='value(projectNumber)'` | Jerome Paquay |
| V9 | Version skew — `cloudbuild.yaml` tags `v2.7.0`, `/api/v1/meta` reports `2.6.0`, root `package.json` says `1.9.2` | §3.1 | Decide which version line is authoritative for the deployed service | Jerome Paquay |
| V10 | Terraform state is local (local Terraform state). Confirm whether a GCS backend is required | §8 / ADR-007 | Inspect `terraform/` for a `backend` block; there is none today | Jerome Paquay |
| V11 | `validation_audits` retention | §4.1 | Inspect the collection and any TTL policy in `YOUR_GCP_PROJECT_ID` | Jerome Paquay |
| V12 | `aether_deployed_architecture.svg` provenance — the editor's image export produces PNG only, so the SVG was authored by some other means | §2.4 | Confirm with the author whether it is hand-written or tool-generated | Jerome Paquay |

---

## Appendix A — References

- Related codelab: [Deploying the Aether Designer to Cloud Run Behind a Sovereign Edge](./deployment_codelab.lab.md)
- Related guide: [FossFLOW — User Guide](./user_guide.md)
- Codebase reference: [`FOSSFLOW_ENCYCLOPEDIA.md`](../FOSSFLOW_ENCYCLOPEDIA.md)
- Spec format contract: [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md)
- Icon curation: [`icon-list-generation-guide.md`](../icon-list-generation-guide.md)
- Worked isometric artefact: [`aether_deployed_architecture.svg`](../aether_deployed_architecture.svg)
- Terraform / IaC source: `terraform/` — `domain_flow_netdev_be.tf`, `modules/cloud_armor/`
- Build pipeline: `backend/cloudbuild.yaml`
- Edge verification: `scripts/verify_edge_security.sh`
- Roadmap and known issues: [`FOSSFLOW_TODO.md`](../FOSSFLOW_TODO.md)
- Security policy: [`SECURITY.md`](../SECURITY.md)
- Diagram conventions: `_standard/MERMAID_CONVENTIONS.md`
- OWASP ModSecurity Core Rule Set v3.3, as applied by Cloud Armor preconfigured expressions
