/**
 * Tasa de referencia USD → ARS. En producción vendrá del PSAV en el momento del
 * pago; aquí es una constante de demostración (la misma que usa el plan de
 * negocio) para que la interfaz sea determinista.
 */
export const TASA_ARS = 1200;

export function precioUsd(valor: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    // En Argentina "$" es el peso: el dólar se escribe "US$".
    currencyDisplay: "symbol",
    minimumFractionDigits: valor % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(valor);
}

export function precioArs(valorUsd: number): string {
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(valorUsd * TASA_ARS));
}

export function fechaCorta(iso: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function haceCuanto(iso: string, ahora = Date.now()): string {
  const segundos = Math.max(1, Math.round((ahora - new Date(iso).getTime()) / 1000));
  const tramos: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
  ];

  let valor = segundos;
  let unidad: Intl.RelativeTimeFormatUnit = "second";
  for (const [factor, siguiente] of tramos) {
    if (valor < factor) break;
    valor = valor / factor;
    unidad = siguiente;
  }

  const rtf = new Intl.RelativeTimeFormat("es", { numeric: "auto" });
  return rtf.format(-Math.round(valor), unidad);
}

export const CONDICIONES = [
  { valor: "nuevo", etiqueta: "Nuevo" },
  { valor: "como-nuevo", etiqueta: "Como nuevo" },
  { valor: "usado", etiqueta: "Usado" },
  { valor: "para-repuesto", etiqueta: "Para repuesto" },
] as const;

export function etiquetaCondicion(valor: string): string {
  return CONDICIONES.find((c) => c.valor === valor)?.etiqueta ?? valor;
}

export function slugify(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Normaliza un celular argentino al formato internacional de WhatsApp
 * (54 9 + código de área + número, sin el 0 ni el 15).
 */
export function whatsappLink(numero: string, mensaje?: string): string {
  const digitos = numero.replace(/\D/g, "");
  let internacional: string;
  if (digitos.startsWith("549")) internacional = digitos;
  else if (digitos.startsWith("54")) internacional = `549${digitos.slice(2)}`;
  else internacional = `549${digitos.replace(/^0+/, "").replace(/^(\d{2,4})15/, "$1")}`;
  const query = mensaje ? `?text=${encodeURIComponent(mensaje)}` : "";
  return `https://wa.me/${internacional}${query}`;
}
