const CACHE_NAME = 'flipbook-v1';
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/styles.css",
  "/script.js",
  "/manifest.json",
  "/service-worker.js",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
  "/assets/pages/page-001.jpg",
  "/assets/pages/page-002.jpg",
  "/assets/pages/page-003.jpg",
  "/assets/pages/page-004.jpg",
  "/assets/pages/page-005.jpg",
  "/assets/pages/page-006.jpg",
  "/assets/pages/page-007.jpg",
  "/assets/pages/page-008.jpg",
  "/assets/pages/page-009.jpg",
  "/assets/pages/page-010.jpg",
  "/assets/pages/page-011.jpg",
  "/assets/pages/page-012.jpg",
  "/assets/pages/page-013.jpg",
  "/assets/pages/page-014.jpg",
  "/assets/pages/page-015.jpg",
  "/assets/pages/page-016.jpg",
  "/assets/pages/page-017.jpg",
  "/assets/pages/page-018.jpg",
  "/assets/pages/page-019.jpg",
  "/assets/pages/page-020.jpg",
  "/assets/pages/page-021.jpg"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
    .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => { if (k !== CACHE_NAME) return caches.delete(k); })))
    .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp => { 
      if (resp && resp.status === 200 && req.url.startsWith(self.location.origin)) { 
        const rc = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, rc));
      }
      return resp;
    }).catch(() => caches.match('/assets/icons/icon-512.png')) )
  );
});
