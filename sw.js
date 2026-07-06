const CACHE = "trick-log-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/anton-latin.woff2",
  "./fonts/anton-latin-ext.woff2",
  "./fonts/spacegrotesk-latin.woff2",
  "./fonts/spacegrotesk-latin-ext.woff2",
  "./fonts/spacemono-400-latin.woff2",
  "./fonts/spacemono-400-latin-ext.woff2",
  "./fonts/spacemono-700-latin.woff2",
  "./fonts/spacemono-700-latin-ext.woff2"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
