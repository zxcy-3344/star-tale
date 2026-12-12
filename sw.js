const CACHE = 'star-tale-v1';
const ASSETS = [
  './', './index.html', './star_tale_web.tar.gz',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './favicon.png'
];
self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(ASSETS);
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (event) {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(caches.match(event.request).then(function (hit) {
    return hit || fetch(event.request).catch(function () {
      return caches.match('./index.html');
    });
  }));
});
