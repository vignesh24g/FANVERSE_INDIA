self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('fanverse-cache-v1').then(function(cache) {
      return cache.addAll([
        './',
        './index.html',
        './styles.css',
        './js/theme-engine.js',
        './js/india-map.js',
        './js/sport-pages.js',
        './script.js',
        './manifest.json',
        // add any image assets you have, e.g.
        // './assets/og-image.png',
      ]);
    })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
