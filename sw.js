const CACHE_NAME = 'fineglass-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './assets/app.css',
  './assets/refinements.css',
  './assets/react.production.min.js',
  './assets/react-dom.production.min.js',
  './assets/babel.min.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((cached) => cached || caches.match('./'))
    )
  );
});
