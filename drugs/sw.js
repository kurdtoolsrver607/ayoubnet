const CACHE_NAME = 'ayoubi-drugs-shell-v3';
const FONT_CACHE = 'ayoubi-drugs-fonts-v1';
const STATIC_ICONS = [
  '/drugs/icon.svg?v=3',
  '/drugs/pwa-192x192.png?v=3',
  '/drugs/apple-touch-icon.png?v=3',
  '/drugs/manifest.webmanifest?v=3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(STATIC_ICONS.map((url) => cache.add(url)))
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

function isCacheableResponse(reqUrl, res) {
  if (!res || res.status !== 200 || res.type !== 'basic') return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (reqUrl.pathname.endsWith('.js') && !ct.includes('javascript')) return false;
  if (reqUrl.pathname.endsWith('.css') && !ct.includes('css')) return false;
  if (reqUrl.pathname.endsWith('.png') && !ct.includes('image/png')) return false;
  if (reqUrl.pathname.endsWith('.svg') && !ct.includes('svg')) return false;
  return true;
}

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

  // Always network-first with content-type validation so stale/404 responses are never cached
  const isCodeOrDoc =
    req.mode === 'navigate' ||
    url.pathname === '/drugs/' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css');

  event.respondWith(
    fetch(isCodeOrDoc ? new Request(req, { cache: 'no-cache' }) : req)
      .then((res) => {
        if (isCacheableResponse(url, res)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const exact = await caches.match(req);
        if (exact) return exact;
        if (req.mode === 'navigate') {
          const shell = await caches.match('/drugs/index.html');
          if (shell) return shell;
        }
        return Response.error();
      })
  );
});
