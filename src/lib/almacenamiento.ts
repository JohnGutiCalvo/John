"use client";

import type { NuevoAnuncio } from "./types";

const CLAVE_BORRADOR = "dolartienda:borrador";
const CLAVE_MIS_ANUNCIOS = "dolartienda:mis-anuncios";

export interface AnuncioPropio {
  id: string;
  slug: string;
  titulo: string;
  ownerToken: string;
  creadoEn: string;
}

function leer<T>(clave: string, porDefecto: T): T {
  if (typeof window === "undefined") return porDefecto;
  try {
    const crudo = window.localStorage.getItem(clave);
    return crudo ? (JSON.parse(crudo) as T) : porDefecto;
  } catch {
    // Modo privado o almacenamiento bloqueado: seguimos sin persistencia.
    return porDefecto;
  }
}

function escribir(clave: string, valor: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin persistencia disponible */
  }
}

export function leerBorrador(): Partial<NuevoAnuncio> | null {
  return leer<Partial<NuevoAnuncio> | null>(CLAVE_BORRADOR, null);
}

export function guardarBorrador(datos: Partial<NuevoAnuncio>): void {
  escribir(CLAVE_BORRADOR, datos);
}

export function borrarBorrador(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CLAVE_BORRADOR);
  } catch {
    /* nada que limpiar */
  }
}

export function misAnuncios(): AnuncioPropio[] {
  return leer<AnuncioPropio[]>(CLAVE_MIS_ANUNCIOS, []);
}

export function recordarAnuncio(anuncio: AnuncioPropio): void {
  const actuales = misAnuncios().filter((a) => a.id !== anuncio.id);
  escribir(CLAVE_MIS_ANUNCIOS, [anuncio, ...actuales]);
}

export function olvidarAnuncio(id: string): void {
  escribir(
    CLAVE_MIS_ANUNCIOS,
    misAnuncios().filter((a) => a.id !== id),
  );
}
