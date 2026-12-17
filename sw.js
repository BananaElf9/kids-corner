// Offline support: everything the site needs is saved on the iPad the first
// time it's opened, so it works on a plane. Bump VERSION on every deploy.
const VERSION = "kids-v3";
const FILES = [
  "./", "index.html", "styles.css?v=3", "manifest.json",
  "js/app.js?v=3", "js/store.js", "js/ui.js", "js/fx.js", "js/quotes.js", "js/explore.js",
  "js/exploreView.js", "js/memorise.js", "js/games.js", "js/art.js", "js/gallery.js", "js/pictures.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Pages: try the network first (so updates arrive), fall back to the saved copy.
// Everything else: saved copy first, network if missing.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put("index.html", copy));
        return res;
      }).catch(() => caches.match("index.html")),
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: false }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    })),
  );
});
