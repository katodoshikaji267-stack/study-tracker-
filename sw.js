const C = "je-v3", F = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
// Pehle internet se naya version, na mile to saved copy
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r.ok ? r : caches.match(e.request, { ignoreSearch: true }).then(c => c || r);
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
