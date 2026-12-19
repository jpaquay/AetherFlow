/* eslint-disable no-restricted-globals */
// FossFLOW service worker.
//
// The previous version precached Create React App paths (static/js/bundle.js,
// static/css/main.css). The app is built with rsbuild, which emits
// content-hashed filenames, so those requests 404'd, cache.addAll() rejected
// and the worker never installed. It also served every request cache-first,
// which would have pinned clients to a stale index.html and cached API
// responses.
//
// This version precaches only the app shell, and picks a strategy per request
// type: network-first for navigations and the API, cache-first for hashed
// static assets, stale-while-revalidate for everything else.

const VERSION = 'v2';
const SHELL_CACHE = `fossflow-shell-${VERSION}`;
const ASSET_CACHE = `fossflow-assets-${VERSION}`;

const swPath = self.location.pathname;
const basePath = swPath.substring(0, swPath.lastIndexOf('/') + 1);

// Only things we know exist. Anything optional is fetched lazily.
const SHELL_URLS = [basePath, `${basePath}manifest.json`, `${basePath}favicon.ico`];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      // Tolerate individual failures so one missing icon cannot block install.
      await Promise.allSettled(
        SHELL_URLS.map((url) => {
          return cache.add(new Request(url, { cache: 'reload' }));
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL_CACHE, ASSET_CACHE]);
      const names = await caches.keys();
      await Promise.all(
        names.map((name) => {
          return keep.has(name) ? undefined : caches.delete(name);
        })
      );
      await self.clients.claim();
    })()
  );
});

// Allow the page to trigger an immediate update.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

const isHashedAsset = (url) => {
  return (
    url.pathname.startsWith(`${basePath}static/`) ||
    /\.[0-9a-f]{8,}\.(js|css|woff2?|png|svg|jpg|jpeg|gif|webp)$/i.test(url.pathname)
  );
};

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw err;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never touch cross-origin or API traffic.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // Navigations: always try the network so a deploy is picked up immediately,
  // fall back to the cached shell when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      networkFirst(request, SHELL_CACHE).catch(async () => {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(basePath)) || Response.error();
      })
    );
    return;
  }

  // Content-hashed assets are immutable.
  if (isHashedAsset(url)) {
    event.respondWith(cacheFirst(request, ASSET_CACHE));
    return;
  }

  // Everything else: serve cached, refresh in the background.
  event.respondWith(
    (async () => {
      const cache = await caches.open(ASSET_CACHE);
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        })
        .catch(() => {
          return undefined;
        });
      return cached || (await network) || Response.error();
    })()
  );
});
