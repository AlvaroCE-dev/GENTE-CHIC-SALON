// Guarda la página en el celular para que abra sin internet.
// Muestra la copia guardada y, si hay señal, trae la versión nueva para la próxima vez.
const CAJA = "registro-salon-v5";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "nunito.woff2", "icono-192.png", "icono-512.png", "icono-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CAJA).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k.startsWith("registro-salon-") && k !== CAJA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // los envíos a Google pasan directo
  const llave = e.request.mode === "navigate" ? "index.html" : e.request;
  e.respondWith(caches.open(CAJA).then(async c => {
    const copia = await c.match(llave);
    const red = fetch(e.request).then(r => { if (r.ok) c.put(llave, r.clone()); return r; });
    if (copia) { e.waitUntil(red.catch(() => {})); return copia; }
    return red;
  }));
});
