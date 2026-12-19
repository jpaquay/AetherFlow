---
id: fossflow-aether-designer-cloud-run
summary: Build the Aether Designer container in the YOUR_BUILD_FACTORY_PROJECT_ID software factory and deploy it to Cloud Run in europe-west1 behind a Cloud Armor protected HTTPS load balancer at flow.netdev.be.
authors: Google Cloud Customer Engineering
keywords: category:infrastructure,product:cloudrun,product:cloudbuild,product:cloudarmor,product:firestore,docType:Codelab
layout: paginated
duration: 62
environment: web
status: draft
---

# Deploying the Aether Designer to Cloud Run Behind a Sovereign Edge

---

## 1. Overview

Duration: 05:00

FossFLOW gives you an isometric canvas. The **Aether Designer** is what this
repository does with it: a FastAPI service that serves the canvas, persists
solution topologies in Firestore, and synthesises Terraform, Cloud Build
config and a codelab from whatever you draw. It is a spec-to-code tool, and
a spec-to-code tool is only credible if its own deployment is traceable to
files you can read.

The obvious approach — `gcloud run deploy --source .` from a laptop — fails
the credibility test twice. It builds in an unattested environment, and it
leaves the service naked on a `run.app` URL with no WAF, no managed
certificate on your own domain, and no rate limiting. This estate separates
the two concerns: **`YOUR_BUILD_FACTORY_PROJECT_ID` builds and attests, `YOUR_GCP_PROJECT_ID`
runs**, and nothing reaches the runtime except through a Cloud Armor policy.

In this lab you deploy the Aether Designer to `europe-west1`, composed of
four pillars:

1. **Hermetic build in the software factory**: `backend/cloudbuild.yaml`
   builds `backend/Dockerfile` and pushes an immutably tagged image to the
   golden Artifact Registry repo in `YOUR_BUILD_FACTORY_PROJECT_ID`.
2. **Cloud Run runtime in `YOUR_GCP_PROJECT_ID`**: FastAPI on Uvicorn, serving the
   canvas at `/` and the synthesis API under `/api/v1/`.
3. **Firestore state**: three collections — `catalog_solutions`,
   `catalog_components`, `validation_audits` — pinned to `europe-west1`.
4. **Sovereign edge**: Terraform provisions a global HTTPS load balancer,
   a Google-managed TLS 1.3 certificate for `flow.netdev.be`, and Cloud
   Armor policy `aether-edge-security` with OWASP CRS v3.3.

### Architecture sketch

```mermaid
flowchart TB
    classDef gcpService fill:#E0F2FE,stroke:#0369A1,stroke-width:1.5px,color:#0F172A
    classDef dataStore fill:#F1F5F9,stroke:#334155,stroke-width:1.5px,color:#0F172A
    classDef cicd fill:#E2E8F0,stroke:#0369A1,stroke-width:1.5px,color:#0F172A
    classDef userActor fill:#FFFFFF,stroke:#0F172A,stroke-width:1.5px,color:#0F172A
    classDef securityBoundary fill:#F8FAFC,stroke:#475569,stroke-width:1.5px,color:#0F172A,stroke-dasharray:6 4
    classDef highlight fill:#FEF3C7,stroke:#CA8A04,stroke-width:2.5px,color:#78350F

    user["Architect browser"]

    subgraph factory["YOUR_BUILD_FACTORY_PROJECT_ID — YOUR_FACTORY_PROJECT_NUMBER"]
        build["Cloud Build — backend/cloudbuild.yaml"]
        ar["Artifact Registry — software-factory-repo"]
    end

    subgraph runtime["YOUR_GCP_PROJECT_ID — europe-west1"]
        armor["Cloud Armor — aether-edge-security"]
        lb["Global external HTTPS LB — flow.netdev.be"]
        run["Cloud Run — aether-designer"]
        fs["Firestore — catalog collections"]
        vertex["Vertex AI reasoning core"]
    end

    user ==> lb
    lb --> armor
    armor --> run
    run --> fs
    run -.-> vertex
    build --> ar
    ar ==> run

    class lb,armor,vertex gcpService
    class run highlight
    class fs dataStore
    class build,ar cicd
    class user userActor
    class factory,runtime securityBoundary
```

### What You Will Learn

- How to build a container hermetically in a separate factory project and
  consume it from a runtime project across a trust boundary.
- How to deploy a FastAPI service to Cloud Run in `europe-west1` with the
  environment contract the application actually reads.
- How to give Cloud Run a least-privilege runtime service account scoped to
  Firestore and Vertex AI only.
- How to front a serverless workload with a global HTTPS load balancer, a
  Google-managed certificate and a Cloud Armor OWASP policy, all from
  Terraform.
- How to prove the WAF works with a negative test that is expected to be
  refused.

### Duration estimate

| Section | Content | Minutes |
| --- | --- | --- |
| 1 | Overview | 5 |
| 2 | Prerequisites and environment setup | 8 |
| 3 | Build the image in the software factory | 12 |
| 4 | Provision Firestore and the runtime identity | 8 |
| 5 | Deploy the Cloud Run service | 10 |
| 6 | Provision the sovereign edge with Terraform | 10 |
| 7 | Verification | 6 |
| 8 | Cleanup | 3 |
| **Total** | | **62** |

---

## 2. Prerequisites and Environment Setup

Duration: 08:00

### Step 2.1: Required IAM roles

The identity running this lab spans two projects. That is deliberate — the
split is the security control — so the role grants are listed per project.

| Role | Scope | Why it is needed |
| --- | --- | --- |
| `roles/cloudbuild.builds.editor` | project `YOUR_BUILD_FACTORY_PROJECT_ID` | Submit the build in Section 3 |
| `roles/artifactregistry.writer` | project `YOUR_BUILD_FACTORY_PROJECT_ID` | Push the image to `software-factory-repo` |
| `roles/run.admin` | project `YOUR_GCP_PROJECT_ID` | Create and update the Cloud Run service |
| `roles/iam.serviceAccountAdmin` | project `YOUR_GCP_PROJECT_ID` | Create the runtime service account in Step 4.2 |
| `roles/iam.serviceAccountUser` | project `YOUR_GCP_PROJECT_ID` | Attach that service account to Cloud Run |
| `roles/datastore.owner` | project `YOUR_GCP_PROJECT_ID` | Create the Firestore database and collections |
| `roles/compute.networkAdmin` | project `YOUR_GCP_PROJECT_ID` | LB, certificate, forwarding rules in Section 6 |
| `roles/compute.securityAdmin` | project `YOUR_GCP_PROJECT_ID` | Cloud Armor policy in Section 6 |
| `roles/serviceusage.serviceUsageAdmin` | both projects | Enable the APIs in Step 2.2 |

The runtime project must also be able to pull from the factory's registry —
that grant is made explicitly in Step 3.3 rather than assumed.

### Step 2.2: Enable the required APIs

Two projects, two API sets. The factory needs only build and registry; the
runtime needs everything the application touches. Enabling the union in both
places is a common shortcut and a bad one — it widens the blast radius of a
compromised factory for no benefit.

```bash
# source: derived from backend/cloudbuild.yaml, backend/requirements.txt and terraform/
FACTORY_APIS=(
  artifactregistry.googleapis.com
  cloudbuild.googleapis.com
)

RUNTIME_APIS=(
  aiplatform.googleapis.com
  artifactregistry.googleapis.com
  cloudkms.googleapis.com
  compute.googleapis.com
  firestore.googleapis.com
  run.googleapis.com
)

gcloud services enable "${FACTORY_APIS[@]}" --project="YOUR_BUILD_FACTORY_PROJECT_ID"
gcloud services enable "${RUNTIME_APIS[@]}" --project="YOUR_GCP_PROJECT_ID"
```

**Expected output**

```
Operation "operations/acat.p2-YOUR_FACTORY_PROJECT_NUMBER-<uuid>" finished successfully.
Operation "operations/acat.p2-<runtime-project-number>-<uuid>" finished successfully.
```

`aiplatform.googleapis.com` is required because `backend/requirements.txt`
pins `google-cloud-aiplatform>=1.44.0` and `backend/agent_gateway.py`
dispatches to Vertex AI. `cloudkms.googleapis.com` covers the CMEK key ring
described in the deployed topology — see the TODO(verify) at the end if you
are not using CMEK.

### Step 2.3: Local CLI versions

| Tool | Minimum version | Check |
| --- | --- | --- |
| `gcloud` | 478.0.0 | `gcloud version` |
| `terraform` | 1.5.0 | `terraform version` |
| `docker` | 26.0 | `docker --version` |
| `curl` | 7.68 | `curl --version` |
| `openssl` | 3.0 | `openssl version` |

`terraform >= 1.5.0` is not a preference — it is the floor declared in
`terraform/provider.tf` (`required_version = ">= 1.5.0"`), with the Google
provider pinned to `~> 5.0`. `openssl` is needed by
`scripts/verify_edge_security.sh` for the TLS 1.3 check in Section 7.

### Step 2.4: Billing and quota notes

- A billing account must be linked to both `YOUR_GCP_PROJECT_ID` and
  `YOUR_BUILD_FACTORY_PROJECT_ID`.
- Running cost while the lab is live: **TODO(verify)** — dominated by the
  Cloud Run minimum-instance floor and the global load balancer forwarding
  rule, neither of which has been measured on this estate. Both bill
  continuously regardless of traffic.
- The global external load balancer keeps charging until the forwarding
  rules and the reserved global address are deleted. Section 8 removes them;
  do not stop at deleting the Cloud Run service.
- Quota to check before starting: `IN_USE_ADDRESSES` (global) in
  `YOUR_GCP_PROJECT_ID` must have at least one free slot for
  `flow-netdev-be-ip`.

### Step 2.5: Initialize environment variables

Every later command reads from this block. Set it once per shell.

```bash
# source: backend/Dockerfile, backend/cloudbuild.yaml, terraform/variables.tf
export PROJECT_ID="YOUR_GCP_PROJECT_ID"
export PROJECT_NUMBER="$(gcloud projects describe "${PROJECT_ID}" --format='value(projectNumber)')"
export REGION="europe-west1"
export ZONE="europe-west1-b"
export ORG_ID="YOUR_ORG_ID"                  # example.com
export FACTORY_PROJECT_ID="YOUR_BUILD_FACTORY_PROJECT_ID" # YOUR_FACTORY_PROJECT_NUMBER

# Lab-specific — every value below appears verbatim in a repo file
export SERVICE_NAME="aether-designer"
export REPO_NAME="software-factory-repo"
export IMAGE_TAG="v2.7.0"
export IMAGE_URI="${REGION}-docker.pkg.dev/${FACTORY_PROJECT_ID}/${REPO_NAME}/${SERVICE_NAME}"
export SA_NAME="aether-run"
export SA_EMAIL="${SA_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"
export DOMAIN="flow.netdev.be"

export CLOUDSDK_CORE_DISABLE_PROMPTS=1
gcloud config set project "${PROJECT_ID}"
gcloud config set compute/region "${REGION}"
```

**Expected output**

```
Updated property [core/project].
Updated property [compute/region].
```

`IMAGE_TAG=v2.7.0` is the tag hardcoded in `backend/cloudbuild.yaml`. Note
that `backend/main.py` reports `"version": "2.6.0"` from `/api/v1/meta` —
the two are out of step. See TODO(verify).

---

## 3. Build the Image in the Software Factory

Duration: 12:00

### Step 3.1: Confirm the Artifact Registry repository exists

The build pushes to a repository it does not create. If
`software-factory-repo` is absent the build fails at the push step, several
minutes in, which is a slow way to learn about a missing repository. Check
first.

```bash
# source: backend/cloudbuild.yaml — push target host and repo path
gcloud artifacts repositories describe "${REPO_NAME}" \
  --project="${FACTORY_PROJECT_ID}" \
  --location="${REGION}" \
  --format="value(name,format)"
```

**Expected output**

```
projects/YOUR_BUILD_FACTORY_PROJECT_ID/locations/europe-west1/repositories/software-factory-repo	DOCKER
```

If it does not exist, create it:

```bash
gcloud artifacts repositories create "${REPO_NAME}" \
  --project="${FACTORY_PROJECT_ID}" \
  --location="${REGION}" \
  --repository-format=docker \
  --description="Golden artifacts for the Aether platform"
```

### Step 3.2: Submit the hermetic build

`backend/cloudbuild.yaml` does exactly two things: build
`backend/Dockerfile` with the repository root as build context, and push all
tags. Nothing is deployed by the build — that separation is what lets the
factory hold write access to the registry without holding deploy rights on
the runtime project.

The build context matters. `backend/Dockerfile` copies both `backend/` and
`aether_designer.html`, and the latter lives at the repository root, so the
build must be submitted from the root with `-f backend/Dockerfile`. The
config already encodes that; submit from the root and it works.

```bash
# source: backend/cloudbuild.yaml
cd /path/to/FossFLOW
gcloud builds submit . \
  --project="${FACTORY_PROJECT_ID}" \
  --region="${REGION}" \
  --config=backend/cloudbuild.yaml
```

This takes about 5 minutes on the configured `E2_HIGHCPU_8` machine.

**Expected output**

```
Creating temporary archive of ... files totalling ... MB before compression.
...
Step #0 - "build-image": Successfully tagged europe-west1-docker.pkg.dev/YOUR_BUILD_FACTORY_PROJECT_ID/software-factory-repo/aether-designer:v2.7.0
Step #1 - "push-image": ... digest: sha256:... size: ...
...
STATUS: SUCCESS
```

The build config sets `logging: CLOUD_LOGGING_ONLY`, so build logs land in
Cloud Logging rather than a GCS bucket. If you see
`build.service_account is required` the project is using a user-specified
build service account and needs one supplied — that is an estate setting,
not a repo setting.

### Step 3.3: Resolve the immutable digest

Tags move; digests do not. Deploy by digest so that the running revision is
provably the artifact this build produced, and so a later `:v2.7.0` retag
cannot silently change what is in production.

```bash
# source: backend/cloudbuild.yaml — image path
export IMAGE_DIGEST="$(gcloud artifacts docker images describe \
  "${IMAGE_URI}:${IMAGE_TAG}" \
  --project="${FACTORY_PROJECT_ID}" \
  --format='value(image_summary.digest)')"
echo "${IMAGE_URI}@${IMAGE_DIGEST}"
```

**Expected output**

```
europe-west1-docker.pkg.dev/YOUR_BUILD_FACTORY_PROJECT_ID/software-factory-repo/aether-designer@sha256:<64 hex chars>
```

### Step 3.4: Grant the runtime project pull access

Cloud Run pulls the image as the runtime project's **service agent**, not as
you. Crossing the project boundary therefore needs an explicit grant on the
registry, and it needs to be `roles/artifactregistry.reader` and nothing
more — the runtime never writes artifacts.

```bash
# source: cross-project consumption implied by backend/cloudbuild.yaml push target
gcloud artifacts repositories add-iam-policy-binding "${REPO_NAME}" \
  --project="${FACTORY_PROJECT_ID}" \
  --location="${REGION}" \
  --member="serviceAccount:service-${PROJECT_NUMBER}@serverless-robot-prod.iam.gserviceaccount.com" \
  --role="roles/artifactregistry.reader"
```

**Expected output**

```
Updated IAM policy for repository [software-factory-repo].
bindings:
- members:
  - serviceAccount:service-<PROJECT_NUMBER>@serverless-robot-prod.iam.gserviceaccount.com
  role: roles/artifactregistry.reader
...
```

---

## 4. Provision Firestore and the Runtime Identity

Duration: 08:00

### Step 4.1: Create the Firestore database in europe-west1

`backend/firestore_repo.py` opens a Firestore client with Application
Default Credentials and uses three collections: `catalog_solutions`,
`catalog_components` and `validation_audits`. The collections are created
implicitly on first write; the *database* is not, and its location is
**immutable after creation**. Getting the region right here is the one
irreversible decision in this lab.

```bash
# source: backend/firestore_repo.py — collections; terraform/variables.tf — region
gcloud firestore databases create \
  --project="${PROJECT_ID}" \
  --location="${REGION}" \
  --type=firestore-native
```

**Expected output**

```
Created database [(default)] in project [YOUR_GCP_PROJECT_ID] with location [europe-west1].
```

If the database already exists you get
`ALREADY_EXISTS: Database already exists`. Confirm its location before
continuing:

```bash
gcloud firestore databases describe --project="${PROJECT_ID}" \
  --format="value(locationId,type)"
```

A location other than `europe-west1` is a residency finding, not a
convenience issue. Stop and escalate rather than deploying against it.

### Step 4.2: Create a least-privilege runtime service account

Cloud Run defaults to the Compute Engine default service account, which
carries `roles/editor` on the whole project. The application needs two
things — read/write Firestore and call Vertex AI — so grant exactly those
and nothing else. This is the difference between a compromised container
reading one Firestore database and a compromised container owning the
project.

```bash
# source: backend/requirements.txt (firestore + aiplatform), backend/firestore_repo.py, backend/agent_gateway.py
gcloud iam service-accounts create "${SA_NAME}" \
  --project="${PROJECT_ID}" \
  --display-name="Aether Designer Cloud Run runtime"

gcloud projects add-iam-policy-binding "${PROJECT_ID}" \
  --member="serviceAccount:${SA_EMAIL}" \
  --role="roles/datastore.user"

gcloud projects add-iam-policy-binding "${PROJECT_ID}" \
  --member="serviceAccount:${SA_EMAIL}" \
  --role="roles/aiplatform.user"
```

**Expected output**

```
Created service account [aether-run].
Updated IAM policy for project [YOUR_GCP_PROJECT_ID].
...
```

Note what is *not* granted: no `roles/datastore.owner` (the app never
creates indexes or databases), no `roles/artifactregistry.reader` (the
service agent pulls the image, not the runtime identity), no logging role
(Cloud Run's agent handles that).

---

## 5. Deploy the Cloud Run Service

Duration: 10:00

### Step 5.1: Deploy the revision

> **Traceability note.** There is no deploy script in this repository.
> `backend/cloudbuild.yaml` stops at the push, and `terraform/` manages only
> the edge — it *references* a Cloud Run service named `aether-designer`
> via `google_compute_region_network_endpoint_group`, but does not create
> it. The command below is therefore reconstructed from three sources: the
> container contract in `backend/Dockerfile`, the environment variables read
> in `backend/main.py`, and the sizing recorded in
> `aether_deployed_architecture.svg`. Treat the sizing flags as
> TODO(verify) against the live service.

The service name is not free choice — Terraform's serverless NEG hardcodes
`service = "aether-designer"`, so a different name silently produces a load
balancer pointing at nothing.

```bash
# source: backend/Dockerfile (port, env defaults), backend/main.py (env contract),
#         terraform/domain_flow_netdev_be.tf (service name), aether_deployed_architecture.svg (sizing)
gcloud run deploy "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --image="${IMAGE_URI}@${IMAGE_DIGEST}" \
  --service-account="${SA_EMAIL}" \
  --port=8080 \
  --cpu=2 \
  --memory=4Gi \
  --min-instances=1 \
  --max-instances=10 \
  --ingress=internal-and-cloud-load-balancing \
  --no-allow-unauthenticated \
  --set-env-vars="PROJECT_ID=${PROJECT_ID},REGION=${REGION}"
```

This takes about 2 minutes.

**Expected output**

```
Deploying container to Cloud Run service [aether-designer] in project [YOUR_GCP_PROJECT_ID] region [europe-west1]
✓ Deploying new service... Done.
Service [aether-designer] revision [aether-designer-00001-abc] has been deployed and is serving 100 percent of traffic.
Service URL: https://aether-designer-<hash>-ew.a.run.app
```

Four flags deserve a sentence each:

- `--port=8080` matches `EXPOSE 8080` and the `uvicorn --port 8080` command
  in `backend/Dockerfile`.
- `--min-instances=1` is what removes cold start. It also means the service
  bills continuously — it is the main cost driver in Step 2.4.
- `--ingress=internal-and-cloud-load-balancing` is what makes Section 6 a
  security control rather than decoration. Without it the `run.app` URL
  bypasses Cloud Armor entirely and the WAF is theatre.
- `PROJECT_ID` and `REGION` are already baked into `backend/Dockerfile` as
  `ENV`, but setting them explicitly means the deployment is self-describing
  and survives a base-image change.

### Step 5.2: Decide the model configuration

`backend/main.py` reads `GEMINI_MODEL` with a default of `gemini-2.5-pro`,
and `/healthz` echoes it back. The default is not overridden above because
the correct value depends on what is actually served from Vertex AI in
`europe-west1` at the time you run this — see TODO(verify). To pin it
explicitly:

```bash
# source: backend/main.py — GEMINI_MODEL environment variable
gcloud run services update "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --update-env-vars="GEMINI_MODEL=<model-id-available-in-europe-west1>"
```

Leave it at the default only if you have confirmed that default resolves.

### Step 5.3: Smoke-test the revision before wiring the edge

Ingress is restricted, so this must go through an authenticated proxy rather
than a plain `curl`. Proving the container is healthy *now* saves you from
debugging a 502 in Section 7 and blaming the load balancer.

```bash
# source: backend/main.py — GET /healthz
gcloud run services proxy "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" --region="${REGION}" --port=8080 &
sleep 5
curl -s http://127.0.0.1:8080/healthz
```

**Expected output**

```json
{"status":"healthy","service":"aether-designer","project":"YOUR_GCP_PROJECT_ID","region":"europe-west1","model":"gemini-2.5-pro","firestore_connected":true}
```

`"firestore_connected": false` means the client failed to initialise —
`backend/firestore_repo.py` catches that and falls back to an in-memory
store rather than crashing. Convenient in development, wrong in production:
if you see `false` here, revisit Step 4.1 and Step 4.2 before continuing.
Stop the proxy with `kill %1`.

---

## 6. Provision the Sovereign Edge with Terraform

Duration: 10:00

### Step 6.1: Review what the configuration creates

`terraform/domain_flow_netdev_be.tf` plus `terraform/modules/cloud_armor`
provision eleven resources. Read them before applying — several are global
and billable, and two are slow.

| Resource | Name | Note |
| --- | --- | --- |
| `google_compute_global_address` | `flow-netdev-be-ip` | Global anycast IPv4 |
| `google_compute_managed_ssl_certificate` | `flow-netdev-be-cert` | Google-managed, `flow.netdev.be` |
| `google_compute_region_network_endpoint_group` | `aether-designer-neg` | Serverless NEG → Cloud Run `aether-designer` |
| `google_compute_security_policy` | `aether-edge-security` | Cloud Armor, via module |
| `google_compute_backend_service` | `flow-netdev-be-backend` | 30 s timeout, CDN off, policy attached |
| `google_compute_url_map` | `flow-netdev-be-https-map` | HTTPS routing |
| `google_compute_target_https_proxy` | `flow-netdev-be-https-proxy` | Terminates TLS |
| `google_compute_global_forwarding_rule` | `flow-netdev-be-https-rule` | Port 443 |
| `google_compute_url_map` | `flow-netdev-be-http-redirect-map` | 301 to HTTPS |
| `google_compute_target_http_proxy` | `flow-netdev-be-http-proxy` | Port 80 listener |
| `google_compute_global_forwarding_rule` | `flow-netdev-be-http-rule` | Port 80 |

The Cloud Armor policy carries six rules:

| Priority | Action | Match |
| --- | --- | --- |
| 1000 | `rate_based_ban` | All source IPs — 500 req/60 s conform, ban at 1000/60 s for 600 s, exceed `deny(429)` |
| 2000 | `deny(403)` | `sqli-v33-stable` |
| 2010 | `deny(403)` | `xss-v33-stable` |
| 2020 | `deny(403)` | `rce-v33-stable` |
| 2600 | `deny(403)` | `scannerdetection-v33-stable` |
| 2147483647 | `allow` | Default |

Adaptive Protection layer-7 DDoS defence is enabled with `STANDARD` rule
visibility.

> Note the `rate_limit_threshold` variable in
> `terraform/modules/cloud_armor/variables.tf` defaults to `1000`, but the
> policy body hardcodes `count = 500` for the conform threshold and `1000`
> for the ban threshold. The variable is currently unused by the rule. See
> TODO(verify).

### Step 6.2: Initialize and plan

The configuration declares no remote backend, so `terraform init` produces
**local state** in local Terraform state. That is workable for a lab
and unacceptable for a shared environment — a GCS backend is the fix, and it
is flagged in the architecture doc rather than changed here.

```bash
# source: terraform/provider.tf, terraform/variables.tf
cd terraform
terraform init
terraform plan -out=edge.tfplan
```

**Expected output**

```
Terraform used the selected providers to generate the following execution plan.
...
Plan: 11 to add, 0 to change, 0 to destroy.

Saved the plan to: edge.tfplan
```

Both `project_id` and `region` default to `YOUR_GCP_PROJECT_ID` and
`europe-west1` in `terraform/variables.tf`, so no `-var` flags are needed
for the standard deployment.

### Step 6.3: Apply

```bash
# source: terraform/domain_flow_netdev_be.tf
terraform apply edge.tfplan
```

This takes about 3 minutes for the resources themselves. The managed
certificate stays `PROVISIONING` for considerably longer — see Step 6.4.

**Expected output**

```
Apply complete! Resources: 11 added, 0 changed, 0 destroyed.

Outputs:

flow_netdev_be_ip = "34.x.x.x"
flow_netdev_be_url = "https://flow.netdev.be"
```

### Step 6.4: Point DNS and wait for the certificate

A Google-managed certificate will not issue until the domain resolves to the
load balancer's address. This is the ordering constraint that traps people:
apply, then DNS, then wait — not the other way round.

```bash
# source: terraform/domain_flow_netdev_be.tf — output flow_netdev_be_ip
export LB_IP="$(terraform output -raw flow_netdev_be_ip)"
echo "Create an A record: ${DOMAIN} -> ${LB_IP}"
```

Create the record in whichever zone serves `netdev.be` — TODO(verify): the
zone is not managed by this repository's Terraform, so the exact
`gcloud dns` invocation cannot be given here. The deployed topology also
shows a CAA record pinning issuance to `pki.goog`; add that if it is not
already present.

Then poll:

```bash
watch -n 30 'gcloud compute ssl-certificates describe flow-netdev-be-cert \
  --global --project="YOUR_GCP_PROJECT_ID" \
  --format="value(managed.status,managed.domainStatus)"'
```

Certificate provisioning typically takes 15–60 minutes after DNS resolves
globally.

**Expected output**

```
ACTIVE	flow.netdev.be=ACTIVE
```

---

## 7. Verification

Duration: 06:00

### Step 7.1: Positive test — the service answers through the edge

```bash
# source: scripts/verify_edge_security.sh — Test 1
curl -s "https://${DOMAIN}/healthz"
```

**Expected output**

```json
{"status":"healthy","service":"aether-designer","project":"YOUR_GCP_PROJECT_ID","region":"europe-west1","model":"gemini-2.5-pro","firestore_connected":true}
```

### Step 7.2: Confirm the deployment metadata

```bash
# source: backend/main.py — GET /api/v1/meta
curl -s "https://${DOMAIN}/api/v1/meta"
```

**Expected output**

```json
{"system":"Aether Designer (AEP Studio)","version":"2.6.0","target_project":"YOUR_GCP_PROJECT_ID","build_factory":"YOUR_BUILD_FACTORY_PROJECT_ID","region":"europe-west1","model":"gemini-2.5-pro","compliance":["EHDS_SOVEREIGN","ISO_27001","SLSA_LEVEL_3"]}
```

The `compliance` array is a **self-declared label in application code**, not
an attestation. It is repeated here so that nobody mistakes it for evidence.

### Step 7.3: Negative test — the WAF must refuse an OWASP payload

This is the test that matters. A **failure here is the success condition**:
the request is expected to be rejected with HTTP 403 by Cloud Armor before
it ever reaches Cloud Run. If it returns 200, priority-2000 SQLi rule is not
being evaluated, or traffic is bypassing the load balancer entirely.

```bash
# source: scripts/verify_edge_security.sh — Tests 2 and 3
curl -s -o /dev/null -w "SQLi: %{http_code}\n" \
  "https://${DOMAIN}/api/v1/solutions?query=%27%20OR%20%271%27=%271"
curl -s -o /dev/null -w "XSS:  %{http_code}\n" \
  "https://${DOMAIN}/api/v1/solutions?q=%3Cscript%3Ealert(1)%3C/script%3E"
```

**Expected output**

```
SQLi: 403
XSS:  403
```

### Step 7.4: Run the bundled verification script

The repository ships the whole check as a script, including the TLS 1.3
handshake test. Run it against the production domain rather than the default
`run.app` argument.

```bash
# source: scripts/verify_edge_security.sh
cd ..
./scripts/verify_edge_security.sh "https://${DOMAIN}"
```

**Expected output**

```
=================================================================
Testing Cloud Armor Edge WAF on: https://flow.netdev.be
=================================================================
[Test 1] Testing legitimate HTTPS GET /healthz... PASSED (HTTP 200)
[Test 2] Simulating OWASP SQLi Attack (' OR '1'='1)... PASSED (Blocked by Cloud Armor with HTTP 403)
[Test 3] Simulating OWASP XSS Vector (<script>alert(1)</script>)... PASSED (Blocked by Cloud Armor with HTTP 403)
...
Cloud Armor Edge WAF Verification Complete.
```

### Step 7.5: Confirm the run.app URL is not a bypass

`--ingress=internal-and-cloud-load-balancing` from Step 5.1 is only real if
you check it. The direct URL must refuse you.

```bash
export DIRECT_URL="$(gcloud run services describe "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" --region="${REGION}" --format='value(status.url)')"
curl -s -o /dev/null -w "direct: %{http_code}\n" "${DIRECT_URL}/healthz"
```

**Expected output**

```
direct: 404
```

A `403` is also an acceptable pass. A `200` means the WAF can be walked
around and the deployment is not finished.

### Step 7.6: Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `ERROR: ... API [run.googleapis.com] not enabled` | Step 2.2 skipped, or enablement has not propagated | Re-run Step 2.2, wait 2 minutes, retry |
| `PERMISSION_DENIED: ... requires roles/run.admin` | Caller missing a role from Step 2.1 | `gcloud projects add-iam-policy-binding "${PROJECT_ID}" --member="user:$(gcloud config get-value account)" --role="roles/run.admin"` |
| Cloud Run revision fails with `Image not found` or `denied` | Step 3.4 skipped — the runtime service agent cannot read the factory's registry | Re-run Step 3.4, then `gcloud run services update "${SERVICE_NAME}" --region="${REGION}"` |
| `/healthz` returns `"firestore_connected": false` | Firestore database absent, wrong location, or the runtime SA lacks `roles/datastore.user`. The app degrades to an in-memory store instead of failing | Re-check Step 4.1 and Step 4.2 |
| Load balancer returns `502` while the direct URL is healthy | Serverless NEG points at a service name that does not exist. Terraform hardcodes `aether-designer` | Confirm `gcloud run services list --region="${REGION}"` shows exactly that name |
| Certificate stuck at `PROVISIONING` for over an hour | `flow.netdev.be` does not yet resolve to the LB address globally, or a CAA record forbids `pki.goog` | `dig +short flow.netdev.be` and `dig CAA netdev.be` |
| `Quota 'IN_USE_ADDRESSES' exceeded` | A previous run left `flow-netdev-be-ip` reserved | `gcloud compute addresses delete flow-netdev-be-ip --global` |
| Resource exists but returns 403 to your test client | Org policy inherited from `YOUR_ORG_ID` overrides the project setting | `gcloud resource-manager org-policies list --organization="${ORG_ID}"` |

---

## 8. Cleanup

Duration: 03:00

Order matters. Terraform owns the edge and will fail to destroy the
serverless NEG while the Cloud Run service it references still exists in
some configurations — destroy the edge first, then the runtime.

```bash
# source: terraform/domain_flow_netdev_be.tf
cd terraform
terraform destroy -auto-approve
cd ..

# Runtime
gcloud run services delete "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" --region="${REGION}" --quiet

gcloud iam service-accounts delete "${SA_EMAIL}" \
  --project="${PROJECT_ID}" --quiet

# Factory artifact — omit if other environments consume this tag
gcloud artifacts docker images delete "${IMAGE_URI}:${IMAGE_TAG}" \
  --project="${FACTORY_PROJECT_ID}" --delete-tags --quiet
```

**Expected output**

```
Destroy complete! Resources: 11 destroyed.
Deleted service [aether-designer].
Deleted service account [aether-run@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com].
```

The Firestore database is deliberately **not** deleted — it holds
`catalog_solutions` and `catalog_components`, which are the content, not the
infrastructure. Remove it only if you mean to lose them.

Verify nothing billable is left:

```bash
gcloud compute forwarding-rules list --global --project="${PROJECT_ID}"
gcloud compute addresses list --global --project="${PROJECT_ID}"
gcloud run services list --project="${PROJECT_ID}" --region="${REGION}"
```

**Expected output**

```
Listed 0 items.
Listed 0 items.
Listed 0 items.
```

---

## 9. Conclusion & What You Achieved

Congratulations. You have deployed the Aether Designer as a two-project,
edge-protected service:

- Built **`aether-designer:v2.7.0`** hermetically in `YOUR_BUILD_FACTORY_PROJECT_ID` and
  resolved it to an immutable digest before deploying.
- Deployed **Cloud Run `aether-designer`** in `europe-west1`, reachable only
  through the load balancer.
- Provisioned a **Firestore database pinned to `europe-west1`** and a
  runtime service account holding exactly two roles.
- Enforced **Cloud Armor `aether-edge-security`** with OWASP CRS v3.3 and
  adaptive DDoS defence, and proved it with a negative test that is expected
  to be refused.
- Confirmed the **`run.app` URL is not a bypass**.
- Torn everything down with a verified zero-resource cleanup.

### Where to go next

- [FossFLOW — Architecture](./architecture.md) — how the monorepo, the
  spec-to-render pipeline and this deployment fit together.
- [FossFLOW — User Guide](./user_guide.md) — draw the diagram the service
  now hosts, including the LLM spec-generation path.

---

## TODO(verify)

- [ ] TODO(verify): Cloud Run sizing — `--cpu=2 --memory=4Gi
      --min-instances=1` in Step 5.1 is taken from
      `aether_deployed_architecture.svg`, not from any deployment script.
      Check against `gcloud run services describe aether-designer
      --region=europe-west1`.
- [ ] TODO(verify): `--max-instances=10` and
      `--ingress=internal-and-cloud-load-balancing` are recommendations, not
      recorded values. Confirm the live service configuration.
- [ ] TODO(verify): `GEMINI_MODEL` defaults to `gemini-2.5-pro` in
      `backend/main.py`. Confirm that model ID is served from Vertex AI in
      `europe-west1`; if not, Step 5.2 must set a supported ID.
- [ ] TODO(verify): version skew — `backend/cloudbuild.yaml` tags `v2.7.0`
      while `backend/main.py` reports `"version": "2.6.0"` from
      `/api/v1/meta`. Decide which is authoritative and make the other
      follow.
- [ ] TODO(verify): running cost in Step 2.4 is unmeasured. Derive real
      figures from the billing export for `YOUR_GCP_PROJECT_ID`.
- [ ] TODO(verify): the DNS zone serving `netdev.be` is not managed by this
      repository's Terraform, so Step 6.4 cannot give a concrete
      `gcloud dns record-sets` command. Record where the zone lives.
- [ ] TODO(verify): `rate_limit_threshold` in
      `terraform/modules/cloud_armor/variables.tf` defaults to `1000` but is
      not referenced by the rule, which hardcodes `500`/`1000`. Confirm
      intent.
- [ ] TODO(verify): the CMEK key ring `aether-hcls-ring` and key
      `cmek-primary-key` appear in `aether_deployed_architecture.svg` but in
      no Terraform in this repository. Confirm whether CMEK is applied to
      Firestore and Cloud Run, and where that is provisioned.
- [ ] TODO(verify): the Cloud Run URL
      `https://aether-designer-YOUR_PROJECT_NUMBER.europe-west1.run.app` recorded in
      the SVG has not been resolved against the live service; the numeric
      component is not confirmed to be the `YOUR_GCP_PROJECT_ID` project number.
- [ ] TODO(verify): Terraform uses local state. Confirm whether a GCS
      backend should be configured before this is treated as shared
      infrastructure.
