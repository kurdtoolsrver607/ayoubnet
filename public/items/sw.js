const CACHE_NAME = 'ayoubi-items-v6';
const FONT_CACHE = 'ayoubi-items-fonts-v1';
const CORE_ASSETS = [
  '/items/',
  '/items/index.html',
  '/items/bundle.css',
  '/items/bundle.js',
  '/items/manifest.webmanifest',
  '/items/icon.svg',
  '/items/pwa-192x192.png',
  '/items/pwa-512x512.png',
  '/items/pwa-maskable-512x512.png',
  '/items/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('ayoubi-items-') && k !== CACHE_NAME && k !== FONT_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache Google Fonts with CacheFirst for crisp offline typography
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const fresh = await fetch(req);
          if (fresh && (fresh.status === 200 || fresh.type === 'opaque')) {
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Only handle same-origin /items routes
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith('/items')) return;

  // Network-first with offline cache fallback for /items shell & bundle
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const exact = await caches.match(req, { ignoreSearch: true });
        if (exact) return exact;
        if (req.mode === 'navigate') {
          const shell = await caches.match('/items/index.html');
          if (shell) return shell;
        }
        return Response.error();
      })
  );
});
