"use client";

import type { BilleteraPrivada, CobroPublico } from "./billetera-tipos";

/**
 * Como en "Mis anuncios", la billetera no exige cuenta: el id y el token que
 * devuelve el servidor quedan en este navegador y autorizan cada operación.
 */
const CLAVE = "dolarshop:billetera";

export interface Credenciales {
  id: string;
  token: string;
}

export function leerCredenciales(): Credenciales | null {
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    const datos = crudo ? (JSON.parse(crudo) as Credenciales) : null;
    return datos?.id && datos?.token ? datos : null;
  } catch {
    return null;
  }
}

export function guardarCredenciales(c: Credenciales): void {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(c));
  } catch {
    /* sin almacenamiento: la billetera dura lo que dure la pestaña */
  }
}

export function olvidarCredenciales(): void {
  try {
    window.localStorage.removeItem(CLAVE);
  } catch {
    /* nada que borrar */
  }
}

export class ErrorApi extends Error {
  constructor(
    mensaje: string,
    public readonly status: number,
    public readonly codigo?: string,
  ) {
    super(mensaje);
  }
}

async function api<T>(ruta: string, opciones: { metodo?: string; cuerpo?: unknown; auth?: Credenciales | null } = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (opciones.cuerpo !== undefined) headers["Content-Type"] = "application/json";
  if (opciones.auth) {
    headers["X-Billetera-Id"] = opciones.auth.id;
    headers.Authorization = `Bearer ${opciones.auth.token}`;
  }
  let respuesta: Response;
  try {
    respuesta = await fetch(ruta, {
      method: opciones.metodo ?? "GET",
      headers,
      body: opciones.cuerpo === undefined ? undefined : JSON.stringify(opciones.cuerpo),
      cache: "no-store",
    });
  } catch {
    throw new ErrorApi("Sin conexión. Revisá tu internet y probá de nuevo.", 0);
  }
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new ErrorApi(datos.error ?? "Algo salió mal.", respuesta.status, datos.codigo);
  }
  return datos as T;
}

export const billeteraApi = {
  crear: (nombre: string) =>
    api<{ billetera: BilleteraPrivada; token: string }>("/api/billetera", { metodo: "POST", cuerpo: { nombre } }),
  obtener: (auth: Credenciales) => api<BilleteraPrivada>("/api/billetera", { auth }),
  cargar: (auth: Credenciales, centavos: number) =>
    api<BilleteraPrivada>("/api/billetera/cargar", { metodo: "POST", cuerpo: { centavos }, auth }),
  enviar: (auth: Credenciales, alias: string, centavos: number, concepto: string) =>
    api<BilleteraPrivada>("/api/billetera/enviar", { metodo: "POST", cuerpo: { alias, centavos, concepto }, auth }),
  alias: (alias: string) => api<{ alias: string; nombre: string }>(`/api/billetera/alias/${encodeURIComponent(alias)}`),
  crearCobro: (auth: Credenciales, centavos: number, concepto: string) =>
    api<CobroPublico>("/api/cobros", { metodo: "POST", cuerpo: { centavos, concepto }, auth }),
  cobro: (id: string) => api<CobroPublico>(`/api/cobros/${encodeURIComponent(id)}`),
  pagarCobro: (auth: Credenciales, id: string) =>
    api<{ billetera: BilleteraPrivada; cobro: CobroPublico }>(`/api/cobros/${encodeURIComponent(id)}/pagar`, {
      metodo: "POST",
      auth,
    }),
};

/** Interpreta lo que trae un QR: un link de cobro, un link de alias o un alias suelto. */
export function destinoDeQr(texto: string): string | null {
  const limpio = texto.trim();
  try {
    const url = new URL(limpio);
    const cobro = url.pathname.match(/^\/pagar\/([A-Za-z0-9_-]{8,24})\/?$/);
    if (cobro) return `/pagar/${cobro[1]}`;
    const alias = url.pathname.match(/^\/pagar\/a\/([a-z]+\.[a-z]+\.\d{2,3})\/?$/);
    if (alias) return `/pagar/a/${alias[1]}`;
    return null;
  } catch {
    const alias = limpio.toLowerCase().replace(/^@/, "");
    if (/^[a-z]+\.[a-z]+\.\d{2,3}$/.test(alias)) return `/pagar/a/${alias}`;
    if (/^[A-Za-z0-9_-]{12}$/.test(limpio)) return `/pagar/${limpio}`;
    return null;
  }
}
