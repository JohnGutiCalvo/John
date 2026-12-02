import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DolarShop · Comprá y vendé en dólares",
    short_name: "DolarShop",
    description:
      "Comprá y vendé de todo con pago protegido. Publicá gratis y cobrá en dólares digitales.",
    lang: "es-AR",
    dir: "ltr",
    start_url: "/?origen=app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fff8ec",
    theme_color: "#00804a",
    categories: ["shopping", "finance"],
    icons: [
      { src: "/iconos/icono-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/iconos/icono-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/iconos/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Publicar gratis", short_name: "Publicar", url: "/publicar", icons: [{ src: "/iconos/icono-192.png", sizes: "192x192" }] },
      { name: "Explorar anuncios", short_name: "Explorar", url: "/anuncios", icons: [{ src: "/iconos/icono-192.png", sizes: "192x192" }] },
      { name: "Mis anuncios", short_name: "Mis anuncios", url: "/mis-anuncios", icons: [{ src: "/iconos/icono-192.png", sizes: "192x192" }] },
    ],
  };
}
