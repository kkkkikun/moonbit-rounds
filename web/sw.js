const CACHE_NAME = "moonbit-rounds-v4";
const INDEX_URL = new URL("./index.html", self.location).href;
const ASSETS = [
  "./",
  "./index.html",
  "./app.css",
  "./host.js",
  "./rounds_core.js",
  "./icon.svg",
  "./manifest.webmanifest",
];

function isOwnedCache(name) {
  return /^moonbit-rounds-v[0-9]+$/.test(name);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => isOwnedCache(key) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            cache.put(event.request, copy).catch(() => {});
          }
          return response;
        }).catch(() => {
          if (event.request.mode === "navigate") {
            return cache.match(INDEX_URL);
          }
          return new Response("offline", { status: 503, statusText: "Offline" });
        });
      })
    )
  );
});
