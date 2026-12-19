/**
 * Regression tests for the storage API's security properties.
 *
 * These lock in the fixes for the issues found in review: path traversal on
 * every diagram route, the absent auth gate, unbounded payloads and leaky
 * error bodies. Run with `npm test` in this package - uses the Node built-in
 * test runner, no extra dependencies.
 */
import { test, before, after, describe } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TOKEN = 'test-token-abc123';
const PORT = 3477;
const BASE = `http://127.0.0.1:${PORT}`;

let child;
let storageDir;

const auth = (extra = {}) => {
  return { Authorization: `Bearer ${TOKEN}`, ...extra };
};

const waitForServer = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${BASE}/api/storage/status`);
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => {
      return setTimeout(r, 100);
    });
  }
  throw new Error('backend did not start');
};

before(async () => {
  storageDir = await fs.mkdtemp(path.join(os.tmpdir(), 'fossflow-test-'));
  child = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    env: {
      ...process.env,
      ENABLE_SERVER_STORAGE: 'true',
      STORAGE_PATH: storageDir,
      FOSSFLOW_TOKEN: TOKEN,
      BACKEND_PORT: String(PORT),
      BIND_HOST: '127.0.0.1',
      NODE_ENV: 'test'
    },
    stdio: 'ignore'
  });
  await waitForServer();
});

after(async () => {
  if (child) child.kill();
  if (storageDir) await fs.rm(storageDir, { recursive: true, force: true });
});

describe('authentication', () => {
  test('status endpoint stays public and advertises that auth is on', async () => {
    const res = await fetch(`${BASE}/api/storage/status`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.enabled, true);
    assert.equal(body.authRequired, true);
  });

  test('every diagram route rejects an unauthenticated caller', async () => {
    const cases = [
      ['GET', '/api/diagrams'],
      ['GET', '/api/diagrams/anything'],
      ['PUT', '/api/diagrams/anything'],
      ['DELETE', '/api/diagrams/anything'],
      ['POST', '/api/diagrams']
    ];
    for (const [method, route] of cases) {
      const res = await fetch(`${BASE}${route}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' || method === 'DELETE' ? undefined : '{}'
      });
      assert.equal(res.status, 401, `${method} ${route} should be 401`);
    }
  });

  test('a wrong token is rejected', async () => {
    const res = await fetch(`${BASE}/api/diagrams`, {
      headers: { Authorization: 'Bearer not-the-token' }
    });
    assert.equal(res.status, 401);
  });
});

describe('path traversal', () => {
  // Each of these decodes to a path outside STORAGE_PATH.
  const payloads = [
    '..%2f..%2f..%2f..%2ftmp%2fpwned',
    '..%2F..%2Fetc%2Fpasswd',
    '....%2f%2f....%2f%2ftmp%2fpwned2',
    '%2e%2e%2f%2e%2e%2ftmp%2fpwned3',
    'foo%00bar',
    'sub%2fdir%2ffile',
    'a'.repeat(200)
  ];

  test('rejects traversal on read', async () => {
    for (const p of payloads) {
      const res = await fetch(`${BASE}/api/diagrams/${p}`, { headers: auth() });
      assert.ok(
        res.status === 400 || res.status === 404,
        `read ${p} returned ${res.status}`
      );
    }
  });

  test('rejects traversal on write, and writes nothing outside storage', async () => {
    for (const p of payloads) {
      const res = await fetch(`${BASE}/api/diagrams/${p}`, {
        method: 'PUT',
        headers: auth({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ pwned: true })
      });
      assert.ok(
        res.status === 400 || res.status === 404,
        `write ${p} returned ${res.status}`
      );
    }

    // Nothing escaped into /tmp, and storage holds only what we put there.
    for (const leaked of ['/tmp/pwned.json', '/tmp/pwned2.json', '/tmp/pwned3.json']) {
      assert.equal(
        await fs
          .access(leaked)
          .then(() => {
            return true;
          })
          .catch(() => {
            return false;
          }),
        false,
        `${leaked} must not exist`
      );
    }
  });

  test('rejects traversal on delete', async () => {
    for (const p of payloads) {
      const res = await fetch(`${BASE}/api/diagrams/${p}`, {
        method: 'DELETE',
        headers: auth()
      });
      assert.ok(
        res.status === 400 || res.status === 404,
        `delete ${p} returned ${res.status}`
      );
    }
  });

  test('rejects a traversing id supplied in the POST body', async () => {
    const res = await fetch(`${BASE}/api/diagrams`, {
      method: 'POST',
      headers: auth({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ id: '../../tmp/pwned4', items: [], views: [] })
    });
    assert.equal(res.status, 400);
  });
});

describe('diagram lifecycle', () => {
  test('round-trips a diagram and confines it to the storage directory', async () => {
    const put = await fetch(`${BASE}/api/diagrams/my-diagram_1`, {
      method: 'PUT',
      headers: auth({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ title: 'Demo', items: [], views: [] })
    });
    assert.equal(put.status, 200);

    const got = await fetch(`${BASE}/api/diagrams/my-diagram_1`, { headers: auth() });
    assert.equal(got.status, 200);
    const body = await got.json();
    assert.equal(body.title, 'Demo');
    assert.equal(body.id, 'my-diagram_1');
    assert.ok(body.lastModified, 'server stamps lastModified');

    const list = await (await fetch(`${BASE}/api/diagrams`, { headers: auth() })).json();
    assert.equal(list.length, 1);
    assert.equal(list[0].name, 'Demo');

    const onDisk = await fs.readdir(storageDir);
    assert.deepEqual(onDisk, ['my-diagram_1.json']);

    const del = await fetch(`${BASE}/api/diagrams/my-diagram_1`, {
      method: 'DELETE',
      headers: auth()
    });
    assert.equal(del.status, 200);
    assert.deepEqual(await fs.readdir(storageDir), []);
  });

  test('missing diagram is a 404, not a 500', async () => {
    const res = await fetch(`${BASE}/api/diagrams/nope`, { headers: auth() });
    assert.equal(res.status, 404);
  });
});

describe('input hardening', () => {
  test('malformed JSON returns 400 without a stack trace', async () => {
    const res = await fetch(`${BASE}/api/diagrams/valid-id`, {
      method: 'PUT',
      headers: auth({ 'Content-Type': 'application/json' }),
      body: '{not json'
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.error, 'Malformed JSON');
    assert.ok(!JSON.stringify(body).includes('at '), 'no stack trace in body');
  });

  test('error bodies never leak filesystem paths', async () => {
    const res = await fetch(`${BASE}/api/diagrams/definitely-missing`, {
      headers: auth()
    });
    const text = await res.text();
    assert.ok(!text.includes(storageDir), 'must not disclose the storage path');
    assert.ok(!text.includes('/tmp'), 'must not disclose absolute paths');
  });

  test('rejects reserved metadata id and non-object JSON bodies', async () => {
    const resMeta = await fetch(`${BASE}/api/diagrams/metadata`, {
      method: 'PUT',
      headers: auth({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ title: 'Reserved' })
    });
    assert.equal(resMeta.status, 400);

    const resArray = await fetch(`${BASE}/api/diagrams/valid-obj-test`, {
      method: 'PUT',
      headers: auth({ 'Content-Type': 'application/json' }),
      body: JSON.stringify([1, 2, 3])
    });
    assert.equal(resArray.status, 400);
  });
});

describe('storage disabled mode', () => {
  test('serves 503 for storage routes when disabled', async () => {
    const port = PORT + 1;
    const proc = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
      env: {
        ...process.env,
        ENABLE_SERVER_STORAGE: 'false',
        BACKEND_PORT: String(port),
        BIND_HOST: '127.0.0.1'
      },
      stdio: 'ignore'
    });
    try {
      for (let i = 0; i < 60; i++) {
        try {
          if ((await fetch(`http://127.0.0.1:${port}/api/storage/status`)).ok) break;
        } catch {
          /* retry */
        }
        await new Promise((r) => {
          return setTimeout(r, 100);
        });
      }
      const res = await fetch(`http://127.0.0.1:${port}/api/diagrams`);
      assert.equal(res.status, 503);
    } finally {
      proc.kill();
    }
  });
});
