/* Peptid-Tracker: macht die App offline nutzbar. Kümmert sich nur um die Tracker-Dateien, nicht um die Webseite. */
const CACHE = "peptid-tracker";
const FILES = ["tracker.html", "tracker-daten.json", "tracker.webmanifest", "tracker-en.html", "tracker-daten-en.json", "tracker-en.webmanifest", "tracker-ru.html", "tracker-daten-ru.json", "tracker-ru.webmanifest", "tracker-icon-180.png", "tracker-icon-192.png", "tracker-icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !FILES.includes(url.pathname.split("/").pop())) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
