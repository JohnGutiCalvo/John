import path from "node:path";

import { abrirAlmacen } from "./almacen";

/**
 * Las fotos NO se guardan en `public/`: en producción Next resuelve esa carpeta
 * con un manifiesto creado durante el build, así que un archivo escrito después
 * de arrancar nunca se serviría. Se guardan en el almacén (Netlify Blobs en
 * producción, `data/` en local) y se sirven desde `/api/fotos/[nombre]`.
 */
export const almacenFotos = () => abrirAlmacen("dolarshop-fotos");

export const TIPOS_PERMITIDOS: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "image/gif": ".gif",
};

export const TIPO_POR_EXTENSION: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

/** Solo aceptamos los nombres que genera la propia subida: UUID + extensión. */
const NOMBRE_VALIDO = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.[a-z]{3,4}$/;

export function esNombreDeFotoValido(nombre: string): boolean {
  return NOMBRE_VALIDO.test(nombre) && path.basename(nombre) === nombre;
}

export function urlPublicaDeFoto(nombre: string): string {
  return `/api/fotos/${nombre}`;
}
