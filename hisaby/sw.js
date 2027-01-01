/* ==========================================================================
   Hisabat Pro (ayoubi.site/hisaby/) Service Worker — v2
   Enables offline opening, static asset caching, and OCR library caching.
   ========================================================================== */

const CACHE_NAME = 'hisaby-pwa-v21';
const APP_SHELL = [
  './',
  './index.html',
  './hisaby.css?v=20270101a',
  './hisaby.js?v=20270101a',
  './manifest.webmanifest?v=1',
  './icon.svg?v=1',
  './pwa-192x192.png?v=1',
  './pwa-512x512.png?v=1',
  './apple-touch-icon.png?v=1',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          APP_SHELL.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('hisaby-pwa-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isCacheableExternal(url) {
  const host = url.hostname;
  return (
    host === 'www.gstatic.com' ||
    host === 'fonts.googleapis.com' ||
    host === 'fonts.gstatic.com' ||
    host === 'cdn.jsdelivr.net' ||
    host === 'cdnjs.cloudflare.com' ||
    host === 'tessdata.projectnaptha.com'
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never intercept API routes, Firebase Realtime Database / Auth, or live gold price APIs
  if (
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('firebaseio.com') ||
    (url.hostname.includes('googleapis.com') && url.hostname !== 'fonts.googleapis.com') ||
    url.hostname.includes('firebaseapp.com') ||
    url.hostname === 'api.gold-api.com'
  ) {
    return;
  }

  // Same-origin navigations: network-first, fall back to cached app shell
  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match('./index.html') || caches.match('./'))
        )
    );
    return;
  }

  // Same-origin static assets in /hisaby/: stale-while-revalidate
  if (url.origin === self.location.origin && url.pathname.startsWith('/hisaby/')) {
    event.respondWith(
      caches.match(req, { ignoreSearch: false }).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached || caches.match(req, { ignoreSearch: true }));

        return cached || networkFetch;
      })
    );
    return;
  }

  // Cache-first for external SDKs, fonts, and Tesseract OCR engine/traineddata
  if (isCacheableExternal(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
  }
});
