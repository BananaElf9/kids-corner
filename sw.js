// Offline support: everything the site needs is saved on the iPad the first
// time it's opened, so it works on a plane. Bump VERSION on every deploy.
const VERSION = "kids-v4";
const FILES = [
  "./", "index.html", "styles.css?v=4", "manifest.json",
  "js/app.js?v=4", "js/store.js", "js/ui.js", "js/fx.js", "js/quotes.js", "js/explore.js",
  "js/exploreView.js", "js/memorise.js", "js/games.js", "js/art.js", "js/gallery.js", "js/pictures.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Online: always fetch the latest (so fixes reach the iPad straight away) and
// refresh the saved copy. Offline: use the saved copy.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === "navigate" ? "index.html" : req;
  e.respondWith(
    fetch(req.url, { cache: "no-cache" }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(key).then((hit) => hit || Response.error())),
  );
});
