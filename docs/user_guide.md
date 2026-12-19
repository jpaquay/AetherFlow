# FossFLOW — User Guide

> **Scope.** This guide is the *task-oriented* companion to
> [`FOSSFLOW_ENCYCLOPEDIA.md`](../FOSSFLOW_ENCYCLOPEDIA.md). The encyclopedia
> tells you how the codebase is organised — stores, layers, components, hooks.
> This guide tells you how to *use* the designer to get a diagram out of it:
> by hand, or by having a model write the spec for you.
>
> Where a topic is already covered in depth elsewhere in the repo, this guide
> links rather than restates. In particular the compact-format field reference
> lives in [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md) and is not
> duplicated here.

| Field | Value |
| --- | --- |
| Applies to | `fossflow-monorepo` v1.9.2 |
| Packages | `fossflow-lib`, `fossflow-app`, `fossflow-backend` |
| Hosted instance | `https://flow.netdev.be` |
| Upstream demo | `https://stan-smith.github.io/FossFLOW/` |
| Last reviewed | 2026-09-10 |

---

## 1. What FossFLOW is, and when to reach for it

FossFLOW is a Progressive Web App for drawing **isometric** architecture
diagrams. You place items on a 2.5D tile grid, give each one an icon from a
loaded icon pack, connect them, and export the result as PNG or as JSON.
It runs entirely client-side — the editor works offline, and the optional
backend only adds shared persistence.

Two things make it worth documenting beyond "it's a drawing tool":

1. **The model is a plain, small JSON document.** Nothing about a diagram is
   locked in a binary canvas. Items, positions and connections are three
   arrays. That is what makes the next point possible.
2. **There is a compact spec format designed for language models.** You can
   describe an architecture in prose, have a model emit a ~20-line JSON
   spec, and open it directly in the editor. This is the *spec-to-code*
   path, and it is the reason FossFLOW earns its place in the toolchain
   rather than being one more diagram editor.

### 1.1 Isometric diagram or flowchart? Pick deliberately

FossFLOW's isometric output and a Mermaid flowchart answer different
questions, and the fastest way to waste an afternoon is to use one for the
other's job. The architecture doc for this project
([`architecture.md`](./architecture.md)) discusses the split in design terms;
here is the practical rule.

| Reach for **FossFLOW isometric** when… | Reach for a **Mermaid flowchart** when… |
| --- | --- |
| The audience is an executive, a customer, or a slide | The audience is an engineer reading a repo |
| You want *presence* — the estate as a place, with depth and mass | You want *precision* — exact edges, labels, conditions |
| The diagram will be looked at, not diffed | The diagram must live in Git and survive review |
| Layout is part of the message: zones, tiers, physical grouping | Layout should be the renderer's problem, not yours |
| You are showing **what exists** | You are showing **what happens**, in order |
| Output is a PNG in a deck | Output is a fenced block in Markdown |

They are complementary, not competing. The healthy pattern on this estate is:
**Mermaid in the repo, isometric in the deck**, both generated from the same
understanding of the system. `aether_deployed_architecture.svg` is the deck
artifact; the two Mermaid diagrams in
[`architecture.md`](./architecture.md) are the repo artifacts. Neither
replaces the other.

---

## 2. The isometric model

Before the UI makes sense, three concepts have to.

### 2.1 Tiles, not pixels

The canvas is a grid of **isometric tiles**. A position is a `{ x, y }` tile
coordinate, not a pixel offset. `x` increases to the lower-right on screen,
`y` to the lower-left. Practical consequences:

- Coordinates are small integers. The generation guide recommends keeping
  them in the **-20 to +20** range; anything outside that is usually a
  mistake, and the validation checklist in
  [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md) calls it out.
- `(0, 0)` is the centre of the scene. Build outwards from it.
- Two items on the same tile overlap. There is no automatic collision
  resolution — spacing is your responsibility, which is exactly why the
  format is easy for a model to emit and easy for you to hand-tune afterwards.

A workable convention for cloud architecture: put each **tier** on its own
`y` band, roughly 4–6 tiles apart, and spread the members of a tier along
`x`. That produces the layered look you see in the Aether example.

### 2.2 Items, views and icons

The model separates *what exists* from *where it is drawn*:

- **Items** are the things — a Cloud Run service, a database, a user. An
  item has a name, an icon reference and a description. It has no position.
- **Views** place items. A view holds a list of `(item, tile)` placements
  plus a list of connectors. One model can carry several views over the same
  item set; in practice most diagrams have exactly one.
- **Icons** are resolved by *reference*, not embedded. An item stores the
  string `"gcp-cloud-run"`, and the icon URL is looked up in whichever icon
  packs the session has loaded.

That last point matters more than it looks. `transformFromCompactFormat` in
`packages/fossflow-lib/src/utils/exportOptions.ts` takes the icon library as
an *argument* rather than importing it, specifically so the published bundle
does not carry all five isopacks — about 1,062 base64 SVGs, ~2.4 MB. The
upshot for you: an icon reference that does not resolve does not break the
import, it falls back to a blank icon. If items come in unstyled, the icon
pack is missing, not the spec.

### 2.3 Connectors

A connector joins two items. In the compact format it is just a pair of item
indices. In the full model it is an anchored path that can be re-routed and
labelled in the UI. Since v1.9 the default creation mode is **click-based**
— click the source, then the target — with the original drag mode still
available under *Settings → Connectors*.

---

## 3. Creating a diagram by hand

### 3.1 Get an editor in front of you

Three options, in ascending order of setup cost.

| Option | Command / URL | When |
| --- | --- | --- |
| Hosted instance | `https://flow.netdev.be` | Demos, quick sketches, no install |
| Local container | `npm run docker:run` | You want server-side persistence |
| Local dev server | `npm run dev` | You are changing the code |

Local dev, from the repo root:

```bash
# source: package.json — "scripts.dev"
npm install
npm run dev
```

`npm run dev` sets `NODE_ENV=development` and starts the app workspace via
rsbuild (`packages/fossflow-app/package.json` → `"start": "rsbuild dev"`).
To iterate on the library at the same time, run `npm run dev:lib` in a
second terminal.

The container route uses the multi-stage root `Dockerfile` — nginx serving
the built SPA on port 80, with the Node storage backend on loopback:3001
behind an `/api/` proxy:

```bash
# source: package.json — "scripts.docker:run" -> compose.dev.yml
npm run docker:run
# SPA on http://localhost:3000
```

### 3.2 Place, connect, annotate

The working loop is short:

1. **Add items** from the icon panel. Drag an icon onto a tile, or place it
   and drag it into position afterwards.
2. **Name each item** as you place it. Names cap at 30 characters in the
   compact format, so if you plan to round-trip through JSON, keep them
   short from the start — `Cloud Run: aether-designer` rather than a
   sentence.
3. **Connect** — click the source item, then the target. Switch to drag mode
   in *Settings → Connectors* if you prefer it.
4. **Describe** each item. The description field carries up to 100
   characters into the compact format and is where you put the detail that
   does not fit on the label: sizing, region, endpoint path.
5. **Group by zone** using the tile bands described in §2.1.

Autosave writes to session storage every 5 seconds, so a browser crash costs
you seconds rather than the diagram. That is *not* durable storage — see §5.

### 3.3 Keyboard and pointer

Hotkeys, pan behaviour and zoom behaviour are configuration, not hardcoded:
`packages/fossflow-lib/src/config/hotkeys.ts`, `panSettings.ts` and
`zoomSettings.ts`. The in-app help dialog (*Keyboard Shortcuts & Help*)
renders the live binding table, which is more trustworthy than any list
written here would be six months from now. Read it there.

---

## 4. The spec format and the LLM generation path

This is the distinctive capability. Everything above is table stakes for a
diagram editor; this part is not.

### 4.1 Why a compact format exists

The full model JSON is verbose: UUIDs, anchors, colour objects, embedded
icon data URLs. It round-trips perfectly but it is a poor thing to ask a
model to write — you burn tokens on structure rather than on architecture,
and every extra required field is another chance to emit something invalid.

The compact format strips it to four keys and reports **70–90% fewer tokens**
than the full JSON for the same diagram. The shape:

```json
{
  "t": "Diagram Title",
  "i": [
    ["Item Name", "icon_name", "Description"]
  ],
  "v": [
    [
      [[0, 2, 4], [1, -2, 6]],
      [[0, 1], [1, 0]]
    ]
  ],
  "_": { "f": "compact", "v": "1.0" }
}
```

- `t` — title, ≤ 40 characters.
- `i` — items, each a 3-tuple of `[name ≤30, icon, description ≤100]`.
- `v` — views. Each view is `[positions, connections]`, where a position is
  `[itemIndex, x, y]` and a connection is `[fromIndex, toIndex]`.
- `_` — the format marker. **Must** be exactly `{"f": "compact", "v": "1.0"}`.
  This is what the importer keys off.

Field-by-field detail, the full icon catalogue (ISOFLOW generic, plus ~320
AWS, ~369 Azure and ~280 GCP icons under `aws-` / `azure-` / `gcp-`
prefixes), three worked examples and the pre-flight validation checklist are
all in [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md). Do not
reproduce them from memory — the icon IDs in particular must be exact.

### 4.2 Generating a spec with a model

The workflow that actually works:

**Step 1 — give the model the format, not a description of it.** Paste
`LLM-GENERATION-GUIDE.md` into the context. It is ~10 KB and contains the
icon list, the coordinate bounds and the validation checklist. A model with
the guide in context emits valid specs; a model working from a prose summary
invents icon names.

**Step 2 — describe the architecture in terms of items and flows.** Name the
components, say which talks to which, and state the tiers. Resist describing
layout — the model is better at deciding tile bands than you are at
dictating them, and you will re-tune positions in the editor anyway.

**Step 3 — constrain the output.** Ask for the compact JSON and nothing
else. Explicitly: title ≤ 40 chars, names ≤ 30, descriptions ≤ 100,
coordinates within ±20, icon IDs drawn only from the guide's list.

**Step 4 — validate before importing.** Run the checklist from the guide.
The four failures that account for almost all bad specs:

| Failure | Symptom on import | Fix |
| --- | --- | --- |
| Icon ID not in the catalogue | Items appear with blank icons | Correct to an exact ID from the guide |
| `_` metadata wrong or missing | File imports as *full* model and fails validation | Set exactly `{"f": "compact", "v": "1.0"}` |
| Connection index out of range | Connector silently dropped | Indices must refer to existing `i` entries |
| Coordinates far outside ±20 | Items land off-canvas | Rescale into range |

**Step 5 — import and hand-tune.** *Main menu → Open*, pick the file. The
importer detects `_.f === "compact"` and calls
`transformFromCompactFormat(modelData, model.icons)`, resolving icons
against the packs loaded in *this* session. Then move things around. The
model gets you 90% of a diagram in one shot; the last 10% is taste, and
taste is faster with a mouse.

Import is defensive by design. A diagram file is untrusted input — it is a
shareable artefact someone else may have authored — so `MainMenu.tsx` parses
it through `parseModelFile`, checks the result is model-shaped, and surfaces
a readable dialog on failure instead of dying silently. A bad spec tells you
what is wrong; it does not take the editor down with it.

### 4.3 Round-tripping

The path runs both ways, which is what makes it a workflow rather than a
party trick:

- **Export as Compact JSON** (`exportAsCompactJSON`) writes
  `isoflow-export-<timestamp>.compact.json`. Feed that back to a model to
  ask for a variant — "add a Cloud SQL replica in the data tier" — and
  re-import the result.
- **Export as JSON** (`exportAsJSON`) writes the full model. Use this for
  archival and for anything that must survive a version bump; the compact
  format is lossy by construction, dropping colours, connector routing and
  anything else not in the four keys.

The rule of thumb: **compact for machines, full for the record.**

---

## 5. Saving, import and export

### 5.1 The three storage tiers

| Tier | Where it lives | Survives | Enable |
| --- | --- | --- | --- |
| Autosave | Browser session storage, every 5 s | Tab refresh | Always on |
| Local diagrams | Browser `localStorage` (`fossflow_diagrams`) | Browser restart | Always on |
| Server storage | Filesystem via `fossflow-backend` | Everything, shared across clients | `ENABLE_SERVER_STORAGE=true` |

The app probes for the backend at startup
(`packages/fossflow-app/src/services/storageService.ts`) and only shows the
server-storage UI if it answers. No backend, no broken buttons.

### 5.2 The storage backend

`fossflow-backend` is a small Express server — five endpoints, filesystem
persistence, one JSON file per diagram under `STORAGE_PATH`:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/storage/status` | Feature probe; also the container healthcheck |
| `GET` | `/api/diagrams` | List |
| `GET` | `/api/diagrams/:id` | Fetch one |
| `POST` | `/api/diagrams/:id` | Save |
| `DELETE` | `/api/diagrams/:id` | Delete |

Configuration, from `.env.example` and the root `Dockerfile`:

| Variable | Default | Note |
| --- | --- | --- |
| `ENABLE_SERVER_STORAGE` | `true` | Turns the endpoints on |
| `STORAGE_PATH` | `/data/diagrams` | Bind-mounted to `./diagrams` in compose |
| `BACKEND_PORT` | `3001` | Behind the nginx `/api/` proxy |
| `BIND_HOST` | `127.0.0.1` | **Loopback by default** — see below |
| `ENABLE_GIT_BACKUP` | `false` | Optional Git versioning of the store |
| `FOSSFLOW_TOKEN` | *(unset)* | Shared token if you expose the API |
| `DEBUG_LOGGING` | `false` | Per-request logs; leaks diagram names |

`BIND_HOST` defaults to loopback so that only the bundled nginx proxy can
reach the API. If you change it to `0.0.0.0` you are publishing an unguarded
write endpoint — set `FOSSFLOW_TOKEN` at the same time. There is no per-user
model; the token is all-or-nothing.

### 5.3 Exporting an image

*Main menu → Export as image* renders the canvas through `dom-to-image-more`
and downloads a **PNG** (`isoflow-export-<timestamp>.png`). The dialog lets
you set the scale, which is the knob that matters — a 1× export looks soft
in a slide deck. Export at 2× or 3× and let the deck downscale.

Note the output format: the image export path produces PNG, not SVG.
`aether_deployed_architecture.svg` — the worked example in §6 — is a
hand-authored SVG rendition of the same topology, kept alongside the PNG for
crisp scaling in documents. If you need scalable vector output today, that is
the pattern: export the PNG for speed, keep an SVG for the artefacts that
get printed or zoomed.

---

## 6. Worked example — the Aether deployed architecture

The repository ships a real, generated diagram of a real deployment:

- **[`aether_deployed_architecture.svg`](../aether_deployed_architecture.svg)**
  — scalable vector rendition
- **[`aether_deployed_architecture.png`](../aether_deployed_architecture.png)**
  — raster, 1200 × 780
- **[`aether_deployed_architecture_preview.png`](../aether_deployed_architecture_preview.png)**
  — thumbnail

Open the SVG. It is the best available answer to "what is this tool actually
for", and it is worth reading as a design study rather than just looking at.

### 6.1 What it depicts

Three vertical zones, left to right — which is the isometric equivalent of
the tile-band convention from §2.1, applied at zone scale:

**Zone 1 — Edge and ingress.** Cloud DNS zone `netdev.be` with an A record
for `flow.netdev.be` and a CAA record pinning issuance to Google Trust
Services. Behind it a global external HTTPS load balancer with a
Google-managed TLS 1.3 certificate and automatic 80→443 redirect, then Cloud
Armor policy `aether-edge-security` running OWASP CRS v3.3, adaptive
layer-7 DDoS defence and per-IP rate limiting, then a serverless NEG
pointing into `europe-west1`.

**Zone 2 — Runtime, in project `YOUR_GCP_PROJECT_ID`.** The Cloud Run service
`aether-designer` — FastAPI on Uvicorn, serving the canvas UI at `/` and the
API under `/api/v1/` — with Firestore holding `catalog_solutions`,
`catalog_components` and `validation_audits`; Vertex AI as the reasoning
core; and Cloud KMS providing CMEK.

**Zone 3 — Build factory, `YOUR_BUILD_FACTORY_PROJECT_ID`.** Cloud Build producing a
container into Artifact Registry repo `software-factory-repo`, with a
deployment hook into Cloud Run authenticated by Workload Identity
Federation.

Every one of those facts is checkable against a file in this repo — the
Terraform under `terraform/`, `backend/cloudbuild.yaml`, `backend/main.py`.
That is the standard a diagram should be held to, and it is a standard the
spec-to-code path makes cheap to meet: when the diagram is a 20-line JSON
document derived from the same source of truth as the deployment, keeping
them in step is an edit, not a redraw.

### 6.2 What to steal from it

- **Zones as columns.** Three tall bands, each with a numbered heading.
  Reading order is left to right, which matches request flow.
- **Every node carries its identifiers.** Not "load balancer" but the policy
  name, the ruleset version, the thresholds. An architecture diagram that
  you cannot verify is decoration.
- **Region stated once, prominently.** `europe-west1` is a header pill, not
  a footnote — because on this estate it is a constraint, not a detail.
- **Restraint in colour.** Sky for the platform, one gold accent for the
  build factory, one green for the region. The same discipline the Mermaid
  house standard enforces, applied to a different medium.

### 6.3 Reproducing the workflow

To build something equivalent for your own system:

1. Write the topology down in prose — components, connections, zones.
2. Hand it to a model together with
   [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md), asking for
   compact JSON with `gcp-`-prefixed icons.
3. Validate against the checklist (§4.2, step 4).
4. *Main menu → Open* the file.
5. Adjust tile bands so zones read as zones.
6. *Export as image* at 2× or 3×.
7. Commit the export next to the code it describes, so the next person can
   tell whether it is still true.

Steps 1–4 are minutes. Step 5 is where your judgement earns its keep.

---

## 7. Where to go next

| You want to… | Read |
| --- | --- |
| Understand the codebase — stores, layers, hooks | [`FOSSFLOW_ENCYCLOPEDIA.md`](../FOSSFLOW_ENCYCLOPEDIA.md) |
| Write a compact spec correctly, first time | [`LLM-GENERATION-GUIDE.md`](../LLM-GENERATION-GUIDE.md) |
| Add or curate icons | [`icon-list-generation-guide.md`](../icon-list-generation-guide.md) |
| Understand how the pieces fit and deploy | [`architecture.md`](./architecture.md) |
| Deploy the designer to Cloud Run | [`deployment_codelab.lab.md`](./deployment_codelab.lab.md) |
| Know what is broken or planned | [`FOSSFLOW_TODO.md`](../FOSSFLOW_TODO.md) |
| Contribute | [`CONTRIBUTING.md`](../CONTRIBUTING.md) |
| Report a vulnerability | [`SECURITY.md`](../SECURITY.md) |
| Read this in another language | [`docs/README.*.md`](.) — nine translations |

---

## TODO(verify)

- [ ] TODO(verify): the hosted instance at `https://flow.netdev.be` is the
      Aether Designer FastAPI build (`backend/Dockerfile`), not the upstream
      SPA build (root `Dockerfile`). Both exist in this repo and the docs
      treat them as one product in places. Confirm which image the Cloud Run
      service `aether-designer` is currently running.
- [ ] TODO(verify): SVG export. The image export path in
      `ExportImageDialog.tsx` produces PNG only. Confirm whether
      `aether_deployed_architecture.svg` was hand-authored or produced by a
      tool outside this repo, and record which — §5.3 assumes hand-authored.
