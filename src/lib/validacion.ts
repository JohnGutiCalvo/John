import { CATEGORIAS, getCategoria } from "./categorias";
import { ESTADOS } from "./ubicaciones";
import { maxFotos, PLANES } from "./planes";
import type { NuevoAnuncio } from "./types";

export type Errores = Record<string, string>;

export const LIMITES = {
  tituloMin: 8,
  tituloMax: 70,
  descripcionMin: 20,
  descripcionMax: 2000,
  precioMax: 5_000_000,
};

const CONDICIONES_VALIDAS = ["nuevo", "como-nuevo", "usado", "para-repuesto"];

/**
 * Valida el payload de un anuncio nuevo. Se usa igual en el cliente (para el
 * wizard paso a paso) y en el servidor, así el navegador nunca es la única
 * línea de defensa.
 */
export function validarAnuncio(datos: Partial<NuevoAnuncio>): Errores {
  const errores: Errores = {};
  const titulo = (datos.titulo ?? "").trim();
  const descripcion = (datos.descripcion ?? "").trim();

  if (titulo.length < LIMITES.tituloMin) {
    errores.titulo = `El título debe tener al menos ${LIMITES.tituloMin} caracteres.`;
  } else if (titulo.length > LIMITES.tituloMax) {
    errores.titulo = `El título no puede pasar de ${LIMITES.tituloMax} caracteres.`;
  }

  if (descripcion.length < LIMITES.descripcionMin) {
    errores.descripcion = `Describí tu artículo con al menos ${LIMITES.descripcionMin} caracteres.`;
  } else if (descripcion.length > LIMITES.descripcionMax) {
    errores.descripcion = `La descripción no puede pasar de ${LIMITES.descripcionMax} caracteres.`;
  }

  const precio = Number(datos.precioUsd);
  if (!Number.isFinite(precio) || precio < 0) {
    errores.precioUsd = "Indicá un precio válido en dólares.";
  } else if (precio > LIMITES.precioMax) {
    errores.precioUsd = "El precio supera el máximo permitido.";
  }

  if (!datos.categoria || !getCategoria(datos.categoria)) {
    errores.categoria = "Elegí una categoría.";
  } else if (datos.subcategoria) {
    const sub = getCategoria(datos.categoria)!.subcategorias;
    if (!sub.some((s) => s.slug === datos.subcategoria)) {
      errores.subcategoria = "Esa subcategoría no pertenece a la categoría elegida.";
    }
  }

  if (!datos.condicion || !CONDICIONES_VALIDAS.includes(datos.condicion)) {
    errores.condicion = "Indicá el estado del artículo.";
  }

  const plan = datos.plan ?? "gratis";
  if (!PLANES.some((p) => p.id === plan)) {
    errores.plan = "Elegí un plan válido.";
  }

  const fotos = datos.fotos ?? [];
  if (fotos.length === 0) {
    errores.fotos = "Agregá al menos una foto.";
  } else if (fotos.length > maxFotos(plan)) {
    errores.fotos = `El plan ${plan} admite hasta ${maxFotos(plan)} fotos.`;
  }

  const contacto = datos.contacto;
  if (!contacto?.nombre || contacto.nombre.trim().length < 3) {
    errores["contacto.nombre"] = "Escribí tu nombre o el de tu negocio.";
  }
  if (!contacto?.whatsapp || !esTelefonoValido(contacto.whatsapp)) {
    errores["contacto.whatsapp"] = "Escribí un WhatsApp válido, con código de área (ej. 11 2345-6789).";
  }
  if (contacto?.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contacto.email)) {
    errores["contacto.email"] = "Ese correo no parece válido.";
  }
  if (!contacto?.estado || !ESTADOS.includes(contacto.estado as (typeof ESTADOS)[number])) {
    errores["contacto.estado"] = "Elegí tu provincia.";
  }
  if (!contacto?.ciudad || contacto.ciudad.trim().length < 3) {
    errores["contacto.ciudad"] = "Indicá tu ciudad o barrio.";
  }

  return errores;
}

export function esTelefonoValido(numero: string): boolean {
  const digitos = numero.replace(/\D/g, "");
  // 11 2345-6789 (10), 011 15 2345-6789 (13) o +54 9 11 2345-6789 (13)
  return digitos.length >= 10 && digitos.length <= 13;
}

/** Campos que pertenecen a cada paso del asistente de publicación. */
export const CAMPOS_POR_PASO: string[][] = [
  ["categoria", "subcategoria"],
  ["titulo", "descripcion", "precioUsd", "condicion"],
  ["fotos"],
  ["contacto.nombre", "contacto.whatsapp", "contacto.email", "contacto.estado", "contacto.ciudad"],
  ["plan"],
];

export function erroresDelPaso(errores: Errores, paso: number): Errores {
  const campos = CAMPOS_POR_PASO[paso] ?? [];
  return Object.fromEntries(
    Object.entries(errores).filter(([clave]) => campos.includes(clave)),
  );
}

export const TOTAL_CATEGORIAS = CATEGORIAS.length;
