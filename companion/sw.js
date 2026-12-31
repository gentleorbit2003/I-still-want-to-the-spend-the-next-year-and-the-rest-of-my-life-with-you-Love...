'use strict';

const CACHE_NAME = 'kelvin-holiday-transmission-v5';
const PHOTOS = Array.from({ length: 11 }, (_, index) =>
  './assets/photos/photo-' + String(index + 1).padStart(2, '0') + '.webp'
);
const LOCAL_FILES = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './assets/kelvin-run.png', './assets/kelvin-heart-offer.gif', './assets/kelvin-heart-hug.gif',
  './assets/icon-192.png', './assets/icon-512.png', './assets/apple-touch-icon.png',
  ...PHOTOS
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(LOCAL_FILES))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => (key.startsWith('kelvin-holiday-transmission-') || key.startsWith('kelvin-lovey-holiday-')) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      try {
        const response = await fetch(event.request);
        if (response && response.ok) cache.put(event.request, response.clone());
        return response;
      } catch (error) {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
        throw error;
      }
    })
  );
});
