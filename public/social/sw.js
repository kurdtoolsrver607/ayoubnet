const CACHE_NAME = 'kuchat-offline-v6';
const CORE_SHELL = [
  '/social/',
  '/social/index.html',
  '/social/sql-wasm.wasm',
  '/social/manifest.webmanifest',
  '/social/pwa-192x192.png',
  '/social/pwa-512x512.png',
  '/social/pwa-maskable-512x512.png',
  '/social/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        CORE_SHELL.map(function (url) {
          return cache.add(url).catch(function () {});
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) { return k !== CACHE_NAME && k.startsWith('kuchat-offline-'); })
          .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Only handle KUCHAT shell, bundled assets, fonts, and WASM
  const isSocialScope =
    url.pathname.startsWith('/social') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.endsWith('.ttf');
  if (!isSocialScope) return;

  event.respondWith(
    fetch(req)
      .then(function (networkRes) {
        if (networkRes && networkRes.ok) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, clone).catch(function () {});
          });
        }
        return networkRes;
      })
      .catch(function () {
        return caches.match(req).then(function (cached) {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('/social/index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
      })
  );
});
