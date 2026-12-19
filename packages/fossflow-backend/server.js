import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
app.disable('x-powered-by');

const PORT = process.env.BACKEND_PORT || 3001;
// Bind to loopback by default: the nginx sidecar is the only intended client.
// Set BIND_HOST=0.0.0.0 explicitly to expose the API directly.
const BIND_HOST = process.env.BIND_HOST || '127.0.0.1';

// Configuration from environment variables
const STORAGE_ENABLED = process.env.ENABLE_SERVER_STORAGE === 'true';
const STORAGE_PATH = process.env.STORAGE_PATH || '/data/diagrams';
const ENABLE_GIT_BACKUP = process.env.ENABLE_GIT_BACKUP === 'true';
const AUTH_TOKEN = process.env.FOSSFLOW_TOKEN || '';
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const DEBUG = process.env.DEBUG_LOGGING === 'true';

// Resource limits
const MAX_BODY_BYTES = Number(process.env.MAX_DIAGRAM_BYTES || 10 * 1024 * 1024);
const MAX_DIAGRAMS = Number(process.env.MAX_DIAGRAMS || 1000);
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX || 300);

// Diagram IDs are filenames. Keep them boring and reject reserved metadata name.
const DIAGRAM_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const RESERVED_DIAGRAM_IDS = new Set(['metadata']);
const MAX_RATE_BUCKETS = 10_000;

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

const debug = (...args) => {
  if (DEBUG) console.log(...args);
};

/**
 * Resolve a diagram id to an absolute path, refusing anything that could
 * escape STORAGE_PATH. Express URL-decodes route params, so `..%2f..%2f`
 * arrives here as real path separators - the regex is the primary guard and
 * the resolved-path comparison is the backstop.
 */
function resolveDiagramPath(id) {
  if (
    typeof id !== 'string' ||
    !DIAGRAM_ID_RE.test(id) ||
    RESERVED_DIAGRAM_IDS.has(id.toLowerCase())
  ) {
    const err = new Error('Invalid diagram id');
    err.status = 400;
    err.public = 'Invalid diagram id';
    throw err;
  }
  const root = path.resolve(STORAGE_PATH);
  const expected = path.join(root, `${id}.json`);
  const resolved = path.resolve(expected);
  if (resolved !== expected) {
    const err = new Error('Path traversal attempt');
    err.status = 400;
    err.public = 'Invalid diagram id';
    throw err;
  }
  return resolved;
}

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

// Baseline security headers. The frontend gets its full CSP from nginx; this
// covers the API responses and the case where the API is exposed directly.
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  next();
});

// CORS: same-origin by default (nginx proxies /api). Cross-origin callers must
// be named explicitly. In development we allow the rsbuild dev server.
const corsOrigins =
  ALLOWED_ORIGINS.length > 0
    ? ALLOWED_ORIGINS
    : process.env.NODE_ENV === 'production'
      ? false
      : ['http://localhost:3000', 'http://127.0.0.1:3000'];

app.use(
  cors({
    origin: corsOrigins,
    methods: ['GET', 'PUT', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600
  })
);

app.use(express.json({ limit: MAX_BODY_BYTES }));

// Small fixed-window rate limiter. Enough to stop a trivial disk-fill or
// scraping loop without pulling in a dependency.
const rateBuckets = new Map();
setInterval(() => {
  const cutoff = Date.now() - RATE_LIMIT_WINDOW_MS;
  for (const [key, bucket] of rateBuckets) {
    if (bucket.start < cutoff) rateBuckets.delete(key);
  }
}, RATE_LIMIT_WINDOW_MS).unref();

app.use('/api/', (req, res, next) => {
  const key = req.ip || 'unknown';
  const now = Date.now();
  if (rateBuckets.size >= MAX_RATE_BUCKETS && !rateBuckets.has(key)) {
    const cutoff = now - RATE_LIMIT_WINDOW_MS;
    for (const [k, b] of rateBuckets) {
      if (b.start < cutoff) rateBuckets.delete(k);
    }
    if (rateBuckets.size >= MAX_RATE_BUCKETS) rateBuckets.clear();
  }
  let bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start >= RATE_LIMIT_WINDOW_MS) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (bucket.count > RATE_LIMIT_MAX) {
    res.setHeader('Retry-After', Math.ceil(RATE_LIMIT_WINDOW_MS / 1000));
    return res.status(429).json({ error: 'Too many requests' });
  }
  next();
});

/**
 * Bearer-token gate. Enabled whenever FOSSFLOW_TOKEN is set; when it is not,
 * the server boots with a loud warning rather than silently serving an open
 * read/write file store.
 */
function requireAuth(req, res, next) {
  if (!AUTH_TOKEN) return next();
  const header = req.get('authorization') || '';
  const presented = header.startsWith('Bearer ') ? header.slice(7) : '';
  const expected = Buffer.from(AUTH_TOKEN);
  const actual = Buffer.from(presented);
  const ok =
    expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  if (!ok) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// ---------------------------------------------------------------------------
// Public status endpoint
// ---------------------------------------------------------------------------
app.get('/api/storage/status', (req, res) => {
  res.json({
    enabled: STORAGE_ENABLED,
    gitBackup: ENABLE_GIT_BACKUP,
    authRequired: Boolean(AUTH_TOKEN)
  });
});

if (STORAGE_ENABLED) {
  async function ensureStorageDir() {
    try {
      await fs.access(STORAGE_PATH);
    } catch {
      await fs.mkdir(STORAGE_PATH, { recursive: true });
      console.log('Created storage directory');
    }
  }

  ensureStorageDir().catch((err) => {
    console.error('Failed to initialize storage:', err.message);
  });

  // Listing previously read and JSON.parse'd every file on every request.
  // Cache the extracted name per file, keyed by mtime+size, so repeat listings
  // only touch files that actually changed.
  const nameCache = new Map();

  async function readDiagramName(filePath, stats) {
    const key = `${filePath}:${stats.mtimeMs}:${stats.size}`;
    const cached = nameCache.get(filePath);
    if (cached && cached.key === key) return cached.name;

    let name = 'Untitled Diagram';
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const data = JSON.parse(content);
      name = data.name || data.title || name;
    } catch {
      // Unreadable or malformed file: fall back to the generic name rather
      // than failing the whole listing.
    }
    nameCache.set(filePath, { key, name });
    return name;
  }

  /** Write via temp file + rename so a crash cannot truncate a diagram. */
  async function writeAtomic(filePath, contents) {
    const nonce = crypto.randomBytes(6).toString('hex');
    const tmp = `${filePath}.${process.pid}.${nonce}.tmp`;
    try {
      await fs.writeFile(tmp, contents, 'utf-8');
      await fs.rename(tmp, filePath);
    } catch (err) {
      await fs.unlink(tmp).catch(() => {});
      throw err;
    }
  }

  function sendError(res, err, correlationId, fallbackStatus = 500) {
    const status = err.status || fallbackStatus;
    const body = { error: err.public || 'Internal server error' };
    if (status >= 500) {
      body.correlationId = correlationId;
      console.error(`[${correlationId}]`, err.message);
    }
    res.status(status).json(body);
  }

  const newCorrelationId = () => crypto.randomBytes(6).toString('hex');

  // List all diagrams
  app.get('/api/diagrams', requireAuth, async (req, res) => {
    const cid = newCorrelationId();
    try {
      let files;
      try {
        files = await fs.readdir(STORAGE_PATH);
      } catch {
        return res.json([]);
      }

      const candidates = files.filter((f) => {
        return f.endsWith('.json') && f !== 'metadata.json';
      });

      const diagrams = [];
      for (const file of candidates) {
        const id = file.slice(0, -'.json'.length);
        if (!DIAGRAM_ID_RE.test(id)) continue; // ignore anything unexpected
        const filePath = path.join(STORAGE_PATH, file);
        try {
          const stats = await fs.stat(filePath);
          diagrams.push({
            id,
            name: await readDiagramName(filePath, stats),
            lastModified: stats.mtime,
            size: stats.size
          });
        } catch {
          continue;
        }
      }

      debug(`Returning ${diagrams.length} diagrams`);
      res.json(diagrams);
    } catch (error) {
      sendError(res, error, cid);
    }
  });

  // Get a specific diagram
  app.get('/api/diagrams/:id', requireAuth, async (req, res) => {
    const cid = newCorrelationId();
    try {
      const filePath = resolveDiagramPath(req.params.id);
      const content = await fs.readFile(filePath, 'utf-8');
      res.type('application/json').send(content);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return res.status(404).json({ error: 'Diagram not found' });
      }
      sendError(res, error, cid);
    }
  });

  // Save or update a diagram
  app.put('/api/diagrams/:id', requireAuth, async (req, res) => {
    const cid = newCorrelationId();
    try {
      if (!isPlainObject(req.body)) {
        return res.status(400).json({ error: 'Diagram body must be a JSON object' });
      }
      const diagramId = req.params.id;
      const filePath = resolveDiagramPath(diagramId);

      // Enforce MAX_DIAGRAMS when creating a new diagram via PUT (prevents quota bypass)
      let exists = false;
      try {
        await fs.access(filePath);
        exists = true;
      } catch {
        exists = false;
      }
      if (!exists) {
        const existing = await fs.readdir(STORAGE_PATH).catch(() => []);
        if (existing.filter((f) => f.endsWith('.json') && f !== 'metadata.json').length >= MAX_DIAGRAMS) {
          return res.status(507).json({ error: 'Diagram limit reached' });
        }
      }

      const data = {
        ...req.body,
        id: diagramId,
        lastModified: new Date().toISOString()
      };
      const serialized = JSON.stringify(data, null, 2);

      if (Buffer.byteLength(serialized) > MAX_BODY_BYTES) {
        return res.status(413).json({ error: 'Diagram too large' });
      }

      await writeAtomic(filePath, serialized);
      debug(`Saved diagram ${diagramId}`);
      res.json({ success: true, id: diagramId });
    } catch (error) {
      sendError(res, error, cid);
    }
  });

  // Delete a diagram
  app.delete('/api/diagrams/:id', requireAuth, async (req, res) => {
    const cid = newCorrelationId();
    try {
      const filePath = resolveDiagramPath(req.params.id);
      await fs.unlink(filePath);
      nameCache.delete(filePath);
      res.json({ success: true });
    } catch (error) {
      if (error.code === 'ENOENT') {
        return res.status(404).json({ error: 'Diagram not found' });
      }
      sendError(res, error, cid);
    }
  });

  // Create a new diagram
  app.post('/api/diagrams', requireAuth, async (req, res) => {
    const cid = newCorrelationId();
    try {
      if (!isPlainObject(req.body)) {
        return res.status(400).json({ error: 'Diagram body must be a JSON object' });
      }
      const id = req.body.id || `diagram_${Date.now()}`;
      const filePath = resolveDiagramPath(id);

      const existing = await fs.readdir(STORAGE_PATH).catch(() => []);
      if (existing.filter((f) => f.endsWith('.json')).length >= MAX_DIAGRAMS) {
        return res.status(507).json({ error: 'Diagram limit reached' });
      }

      try {
        await fs.access(filePath);
        return res.status(409).json({ error: 'Diagram already exists' });
      } catch {
        // Does not exist yet - proceed.
      }

      const data = {
        ...req.body,
        id,
        created: new Date().toISOString(),
        lastModified: new Date().toISOString()
      };
      const serialized = JSON.stringify(data, null, 2);
      if (Buffer.byteLength(serialized) > MAX_BODY_BYTES) {
        return res.status(413).json({ error: 'Diagram too large' });
      }

      await writeAtomic(filePath, serialized);
      res.status(201).json({ success: true, id });
    } catch (error) {
      sendError(res, error, cid);
    }
  });
} else {
  // Storage disabled - uniform response for every storage route.
  app.all(['/api/diagrams', '/api/diagrams/:id'], (req, res) => {
    res.status(503).json({ error: 'Server storage is disabled' });
  });
}

// Malformed JSON and body-size errors should not surface a stack trace.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Payload too large' });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON' });
  }
  const cid = crypto.randomBytes(6).toString('hex');
  console.error(`[${cid}]`, err.message);
  res.status(500).json({ error: 'Internal server error', correlationId: cid });
});

app.listen(PORT, BIND_HOST, () => {
  console.log(`FossFLOW Backend Server listening on ${BIND_HOST}:${PORT}`);
  console.log(`Server storage: ${STORAGE_ENABLED ? 'ENABLED' : 'DISABLED'}`);
  if (STORAGE_ENABLED) {
    console.log(`Git backup: ${ENABLE_GIT_BACKUP ? 'ENABLED' : 'DISABLED'}`);
    if (!AUTH_TOKEN) {
      console.warn(
        '\n  WARNING: server storage is enabled with no FOSSFLOW_TOKEN set.\n' +
          '  Every diagram is readable, writable and deletable by anyone who\n' +
          '  can reach this service. Set FOSSFLOW_TOKEN to require a bearer\n' +
          '  token, and do not expose this port to an untrusted network.\n'
      );
    }
  }
});
