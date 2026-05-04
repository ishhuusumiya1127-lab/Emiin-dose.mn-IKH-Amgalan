const CACHE_NAME = 'amgalan-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// Суулгах үед файлуудыг кэшлэх
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Интернэтгүй үед кэшээс унших
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});