/* RAZH STORE service worker — final-audit shell cache.
   Offline fallback is for the buyer storefront only. Admin pages remain network-only. */
const CACHE = "razh-store-shell-v5";
const CORE = ["./", "./index.html", "./ui.js", "./backend.js", "./manifest.webmanifest", "./razh-pwa-icon.svg", "./qris-razh-store.jpg"];
const APP_ROOT = new URL("./", self.registration.scope);
const STOREFRONT_PATHS = new Set([APP_ROOT.pathname, new URL("index.html", APP_ROOT).pathname]);

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        // Delete only this app's previous cache versions; never clear unrelated origin caches.
        .filter(key => key.startsWith("razh-store-") && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    if (STOREFRONT_PATHS.has(url.pathname)) {
      event.respondWith(
        fetch(request).then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put("./index.html", copy)).catch(() => {});
          }
          return response;
        }).catch(() => caches.match("./index.html").then(cached => cached || new Response(
          "<main><h1>RAZH STORE</h1><p>Halaman toko offline belum tersedia. Sambungkan internet lalu muat ulang.</p></main>",
          { status: 503, headers: { "Content-Type": "text/html; charset=UTF-8" } }
        )))
      );
    } else {
      // Do not cache admin.html or show the buyer storefront as an admin fallback.
      event.respondWith(fetch(request).catch(() => new Response(
        "<main><h1>Panel admin membutuhkan koneksi internet.</h1><p>Data admin tidak tersedia secara offline.</p></main>",
        { status: 503, headers: { "Content-Type": "text/html; charset=UTF-8" } }
      )));
    }
    return;
  }

  if (["manifest.webmanifest", "razh-pwa-icon.svg", "qris-razh-store.jpg", "ui.js", "backend.js"].some(name => url.pathname.endsWith("/" + name))) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
