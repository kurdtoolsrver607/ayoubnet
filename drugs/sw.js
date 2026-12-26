const CACHE_NAME = 'ayoubi-drugs-shell-v1';
const FONT_CACHE = 'ayoubi-drugs-fonts-v1';
const SHELL_ASSETS = [
  '/drugs/',
  '/drugs/index.html',
  '/drugs/bundle.css',
  '/drugs/bundle.js',
  '/drugs/manifest.webmanifest',
  '/drugs/icon.svg',
  '/drugs/pwa-192x192.png',
  '/drugs/pwa-512x512.png',
  '/drugs/pwa-maskable-512x512.png',
  '/drugs/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('ayoubi-drugs-shell-') && k !== CACHE_NAME)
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

  // Cache Google Fonts only for crisp offline typography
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

  // Strictly never cache Firebase API calls, proxy calls, or anything outside /drugs/ static shell
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith('/drugs')) return;

  // Network-first for shell so security updates propagate instantly
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const exact = await caches.match(req, { ignoreSearch: true });
        if (exact) return exact;
        if (req.mode === 'navigate') {
          const shell = await caches.match('/drugs/index.html');
          if (shell) return shell;
        }
        return Response.error();
      })
  );
});
