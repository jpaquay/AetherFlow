# Engineering Learnings & Operational Notes — `AetherFlow`

| Field | Value |
| :--- | :--- |
| **Module** | `Apps/AetherFlow` |
| **Primary Region** | `europe-west1` |
| **Author Identity** | `jpaquay+github@gmail.com` |
| **Last Audited** | `2026-12-18` |

---

## 1. Architecture & Operational Learnings

- **Documentation Standard**: Standardized on lowercase `docs/` (`docs/LEARNINGS.md`) and canonical `AGENTS.md` with relative `GEMINI.md -> AGENTS.md` and `CLAUDE.md -> AGENTS.md` symlinks under the 3-Tier Workspace Architecture.
- **Security & FinOps Baseline**: Enforces least-privilege IAM, Secret Manager credential loading, regional anchoring in `europe-west1`, and bounded query/API resource guards.
- **AI Model Baseline**: Targets `Gemini Pro` for agentic reasoning and evaluation workflows and `Gemini Flash` for real-time multimodal synthesis where applicable.

---

## 2. CI/CD, Supply-Chain & Private-Repo CodeQL Learnings (2026-12-18)

### 2.1 Retiring Inherited Upstream Workflows (`EthicalCheck`, `Pages`, `Docker Hub`, `Release`)
- **Gotcha**: Forked/derived workflows from `stnsmith/FossFLOW` failed on every push: `ethicalcheck.yml` referenced a deleted external action (`apisec-inc/ethicalcheck-action`) and demo target; `pages.yml` attempted GitHub Pages deployment on a private repo (`has_pages: false`, 404) instead of AetherFlow's live Cloud Run / Terraform deployment (`flow.netdev.be`); `release.yml` chained off `pages.yml` against upstream `.releaserc.json` without `NPM_TOKEN`; and `docker.yml` attempted Docker Hub login as `stnsmith` without `DOCKERHUB_TOKEN`.
- **Pattern**: Remove dead `ethicalcheck.yml`, `pages.yml`, and `.backup` files; constrain `release.yml` to manual `workflow_dispatch`; and migrate `docker.yml` to `ghcr.io/${{ github.repository }}` with `GITHUB_TOKEN` (`packages: write`), verifying single-arch `linux/amd64` container builds (`push: false`, `load: true`, and omitting `cache-to: type=gha` on `workflow_run` because `workflow_run` cache tokens lack write scope) on branch runs while pushing multi-arch `linux/amd64,linux/arm64` only on `v*.*.*` release tags.

### 2.2 Private-Repo CodeQL SARIF Handling & Production Dependency Audit
- **Gotcha**: `github/codeql-action/analyze@v3` on private personal repositories without GitHub Advanced Security Code Scanning fails with `Resource not accessible by integration` (missing `actions: read` and blocked SARIF upload), and `npm audit --omit=dev --audit-level=high` failed on 7 high/critical production advisories (`proxy-addr`, `body-parser`, `lodash-es`, `path-to-regexp`, `react-router`, and `zod <4.6.6`).
- **Pattern**: Upgrade CodeQL to `v4` with explicit `actions: read` permission, `output: codeql-results`, and `upload: ${{ github.event.repository.private && 'never' || 'always' }}` paired with a step summary + `actions/upload-artifact@v7` SARIF upload (`codeql-sarif`); run `npm audit fix` plus upgrade `packages/fossflow-lib` to `zod ^4.6.7` (updating `model.ts` `code: z.ZodIssueCode.custom` -> `code: 'custom'` and `useInitialDataManager.ts` `validationResult.error.errors` -> `validationResult.error.issues`), and bump CI matrix & `engines.node` to `>=20.0.0` (`[20.x, 22.x]`).
