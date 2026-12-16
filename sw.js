// Neyse Halin: sayfa önce ağdan, olmazsa önbellekten
const AD = "nh-v16";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(["./", "index.html", "manifest.json", "ikon-192.png"]))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== AD).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && r.type === "basic") { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request)));
});
