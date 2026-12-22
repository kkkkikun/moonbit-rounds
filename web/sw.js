// 巡记 offline assets.  The page never assumes this worker is ready: it asks
// for `offline-status` and gets an answer computed from the cache each time.
const CACHE_NAME = "moonbit-rounds-v5";
const CACHE_VERSION = CACHE_NAME.slice("moonbit-rounds-v".length);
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

// The real state of the offline copy: every asset must be in the current
// cache.  Nothing is remembered from the install, so a cache the browser
// evicted or a half-written install reads as "not ready".
async function offlineStatus() {
  const missing = [];
  const cache = await caches.open(CACHE_NAME);
  for (const asset of ASSETS) {
    const url = new URL(asset, self.location).href;
    const cached = await cache.match(url, { ignoreSearch: true });
    if (!cached) missing.push(asset);
  }
  return {
    type: "offline-status",
    version: CACHE_VERSION,
    ready: missing.length === 0,
    missing: missing,
  };}

self.addEventListener("install", (event) => {
  // `addAll` is all-or-nothing: one asset that fails to download fails the
  // whole install, and the page reports that instead of a partial copy.
  // An update installs next to the running version; Chrome lets it take over
  // once the pages on the previous version are closed, and the page says
  // which version is in control and which one is waiting.  A waiting worker
  // does not answer messages, so the version is announced here, as soon as
  // the cache is complete.  The open pages are controlled by the previous
  // version, so they are only listed with `includeUncontrolled`.
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .then((clients) => {
        for (const client of clients) {
          client.postMessage({ type: "offline-installed", version: CACHE_VERSION });
        }
      })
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

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "offline-status") return;
  const port = event.ports && event.ports[0];
  event.waitUntil(
    offlineStatus().then((status) => {
      if (port) port.postMessage(status);
    })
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
