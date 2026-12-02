// Service worker de DolarShop.
// - Páginas: primero la red; si no hay conexión, la última copia guardada o la página sin conexión.
// - Archivos estáticos (JS, CSS, íconos, fotos): primero la copia guardada.
// - La API y todo lo que no sea GET nunca se guarda.
const VERSION = "dolarshop-v1";
const SIN_CONEXION = "/sin-conexion.html";
const PRECARGA = [SIN_CONEXION, "/iconos/icono-192.png", "/marca/dolarshop-logo.svg"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(PRECARGA)));
  self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c !== VERSION).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

function esEstatico(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/iconos/") ||
    url.pathname.startsWith("/marca/") ||
    url.pathname.startsWith("/muestras/") ||
    url.pathname.startsWith("/api/fotos/") ||
    url.hostname === "fonts.gstatic.com" ||
    url.hostname === "fonts.googleapis.com"
  );
}

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (request.mode === "navigate") {
    evento.respondWith(
      fetch(request)
        .then((respuesta) => {
          if (respuesta.ok) {
            const copia = respuesta.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copia));
          }
          return respuesta;
        })
        .catch(async () => (await caches.match(request)) || caches.match(SIN_CONEXION))
    );
    return;
  }

  if (esEstatico(url)) {
    evento.respondWith(
      caches.match(request).then(
        (guardada) =>
          guardada ||
          fetch(request).then((respuesta) => {
            if (respuesta.ok || respuesta.type === "opaque") {
              const copia = respuesta.clone();
              caches.open(VERSION).then((cache) => cache.put(request, copia));
            }
            return respuesta;
          })
      )
    );
  }
});
