import type { MetadataRoute } from "next";
import { casosVisibles } from "@/lib/casos";
import { servicios } from "@/lib/servicios";

export const dynamic = "force-static";

const base = "https://dramanuelacaro.com.ar";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["/", "/servicios/", "/quienes-somos/", "/contacto/", "/aviso-legal/", "/privacidad/", "/cookies/"];
  if (casosVisibles.length > 0) rutas.push("/casos-de-exito/");
  return [
    ...rutas.map((r) => ({ url: base + r })),
    ...servicios.map((s) => ({ url: `${base}/servicios/${s.slug}/` })),
  ];
}
