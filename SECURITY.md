# Security

## Reporting a vulnerability

Please report security issues privately via GitHub's
[private vulnerability reporting](https://github.com/jpaquay/AetherFlow/security/advisories/new)
rather than opening a public issue. Include reproduction steps and the
affected version. We aim to acknowledge reports within a week.

## Threat model in one paragraph

FossFLOW is primarily a **client-side** application: with server storage
disabled it never sends your diagrams anywhere, and the only untrusted input
is the diagram or icon file you choose to open. With **server storage
enabled** it additionally runs a small Express service that stores one JSON
file per diagram on disk. That service is the security-sensitive part, and
the guidance below is about running it safely.

## Running server storage safely

### Always set an access token

```bash
# Generate one
openssl rand -hex 32
```

Set it as `FOSSFLOW_TOKEN`. When it is set, every `/api/diagrams` request
must present `Authorization: Bearer <token>`.

**If you do not set it, the storage API is unauthenticated**: anyone who can
reach the port can list, read, overwrite and delete every diagram. The server
prints a warning on startup in this state. It is only appropriate on a
trusted, isolated network.

```bash
docker run -p 80:80 \
  -e FOSSFLOW_TOKEN=your-token-here \
  -v $(pwd)/diagrams:/data/diagrams \
  stnsmith/fossflow:latest
```

### There is no multi-user model

Diagrams have no owner field. Any authenticated caller can read and modify
**every** diagram. The token is a single shared secret granting full access,
not a per-user credential. Do not use server storage as a multi-tenant store.

### Network exposure

- The backend binds to `127.0.0.1` by default and is reached through the
  bundled nginx proxy at `/api/`. Only port 80 is published.
- Override with `BIND_HOST=0.0.0.0` only if you intend to expose the API
  directly — and set `FOSSFLOW_TOKEN` if you do.
- Put TLS in front of it. The app ships no HTTPS of its own, and a bearer
  token over plaintext HTTP is readable by anyone on the path.
- `ALLOWED_ORIGINS` controls CORS. Leave it empty for the default
  same-origin deployment; cross-origin callers must be named explicitly.

### Resource limits

| Variable | Default | Purpose |
|---|---|---|
| `MAX_DIAGRAM_BYTES` | 10485760 (10 MB) | Largest accepted diagram payload |
| `MAX_DIAGRAMS` | 1000 | Cap on stored diagrams |
| `RATE_LIMIT_MAX` | 300 | Requests per window per IP |
| `RATE_LIMIT_WINDOW_MS` | 60000 | Rate limit window |
| `DEBUG_LOGGING` | false | Verbose logs (**leaks diagram names**) |

## What is hardened

The storage API validates diagram ids against `^[A-Za-z0-9_-]{1,64}$` and
re-checks the resolved path, so a request cannot read or write outside the
storage directory. Writes go through a temp file and `rename` so a crash
cannot truncate a diagram. Error bodies are generic and carry a correlation
id; details stay in the server log. These properties are covered by
regression tests in `packages/fossflow-backend/server.test.js` — run them
with `npm test --workspace=packages/fossflow-backend`.

On the client, diagram files and SVG icon uploads are treated as untrusted:
JSON imports are structurally validated before reaching the store, and
uploaded SVGs are stripped of scripts, event handlers, external references
and `foreignObject` before being stored. This matters because an imported
icon is embedded in the diagram and travels to whoever you share it with.
Translation catalogues are rendered through `<Trans>` with an explicit tag
whitelist rather than as raw HTML.

The container serves a Content-Security-Policy that disallows inline scripts
and framing. The Node backend runs as an unprivileged user.

## Known limitations

- **No multi-user access control** (see above).
- **`style-src` allows `'unsafe-inline'`** because MUI/emotion inject styles
  at runtime. Script injection is still blocked by `script-src 'self'`.
- **Git backup is advertised but unimplemented** — `ENABLE_GIT_BACKUP` is
  reported by the status endpoint but does nothing.
- **No TLS**, by design; terminate it upstream.
