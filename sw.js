// sempre prima la rete: la copia salvata serve solo se manca internet
const CACHE = "barrios-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // niente Google (orari, account) e niente gestionale
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/gestionale")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
