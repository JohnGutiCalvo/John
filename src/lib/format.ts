/**
 * Tasa de referencia USD → Bs. En una app real vendría de un servicio externo;
 * aquí se mantiene como constante para que la UI sea determinista.
 */
export const TASA_BS = 36.5;

export function precioUsd(valor: number): string {
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "USD",
    // Sin `narrowSymbol`, es-VE imprime "USD 390" en vez de "$390".
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: valor % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(valor);
}

export function precioBs(valorUsd: number): string {
  return new Intl.NumberFormat("es-VE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valorUsd * TASA_BS);
}

export function fechaCorta(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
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

/** Normaliza un teléfono venezolano a formato internacional para enlaces de WhatsApp. */
export function whatsappLink(numero: string, mensaje?: string): string {
  const digitos = numero.replace(/\D/g, "");
  const internacional = digitos.startsWith("58")
    ? digitos
    : `58${digitos.replace(/^0+/, "")}`;
  const query = mensaje ? `?text=${encodeURIComponent(mensaje)}` : "";
  return `https://wa.me/${internacional}${query}`;
}
