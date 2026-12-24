// 巡记 offline assets.  The page never assumes this worker is ready: it asks
// for `offline-status` and gets an answer computed from the cache each time.
//
// Update lifecycle (R06-A):
//   * a first install activates at once — nothing is in control yet, so
//     there is no page to protect;
//   * an update installs next to the running version and waits for as long
//     as a page on the previous version is open: that page keeps its worker,
//     its cache and its code, and is never reloaded;
//   * once the last page on the previous version is closed, the browser
//     activates the waiting version; `activate` below then removes the old
//     cache.  A page opened after that runs the new version.
const CACHE_NAME = "moonbit-rounds-v6";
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
  //
  // No `skipWaiting()` here.  It would let the new version take over — and
  // `activate` would drop the old cache — while pages are still running on
  // the previous version.  The version is announced here, as soon as the
  // cache is complete, so the pages that are already open hear about it;
  // they are controlled by the previous version, so they are only listed
  // with `includeUncontrolled`.  A page opened later asks the waiting worker
  // directly: `offline-status` is answered in every state.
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

// Runs when this version starts serving: right after a first install, or —
// for an update — once the last page on the previous version is closed.  The
// old cache is no longer in use then.  Only this app's own versioned caches
// are removed; another app on the same origin keeps its caches.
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
