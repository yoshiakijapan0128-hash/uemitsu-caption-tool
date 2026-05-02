const CACHE_NAME = 'uemitsu-tool-v1';
const CACHE_FILES = [
  '/uemitsu-caption-tool/',
  '/uemitsu-caption-tool/index.html',
  '/uemitsu-caption-tool/dashboard.html',
  '/uemitsu-caption-tool/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CACHE_FILES))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
