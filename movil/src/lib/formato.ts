/** Formatos de precios y fechas en español rioplatense, sin depender de Intl. */

/** Cotización de referencia para mostrar pesos (demostración, igual que la web). */
export const TASA_ARS = 1200;

function miles(entero: number): string {
  return Math.abs(entero)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** 16500 → "US$ 16.500" · 546.5 → "US$ 546,50" */
export function precioUsd(valor: number): string {
  const centavos = Math.round(valor * 100);
  const entero = Math.trunc(centavos / 100);
  const resto = Math.abs(centavos % 100);
  return `US$ ${miles(entero)}${resto ? ',' + resto.toString().padStart(2, '0') : ''}`;
}

/** Equivalente en pesos, sin decimales: 520 → "$ 624.000" */
export function precioArs(valorUsd: number): string {
  return `$ ${miles(Math.round(valorUsd * TASA_ARS))}`;
}

export function porcentaje(v: number): string {
  return `${(Math.round(v * 1000) / 10).toString().replace('.', ',')} %`;
}

export function haceCuanto(iso: string, ahora = Date.now()): string {
  const min = Math.max(1, Math.round((ahora - new Date(iso).getTime()) / 60000));
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `hace ${h} ${h === 1 ? 'hora' : 'horas'}`;
  const d = Math.round(h / 24);
  return `hace ${d} ${d === 1 ? 'día' : 'días'}`;
}

const CONDICIONES: Record<string, string> = {
  nuevo: 'Nuevo',
  'como-nuevo': 'Como nuevo',
  usado: 'Usado',
  'para-repuesto': 'Para repuesto',
};
export const etiquetaCondicion = (c: string) => CONDICIONES[c] ?? c;

/** Arma el enlace de WhatsApp con el número en formato internacional argentino. */
export function enlaceWhatsapp(numero: string, mensaje?: string): string {
  const d = numero.replace(/\D/g, '');
  let intl: string;
  if (d.startsWith('549')) intl = d;
  else if (d.startsWith('54')) intl = `549${d.slice(2)}`;
  else intl = `549${d.replace(/^0+/, '').replace(/^(\d{2,4})15/, '$1')}`;
  return `https://wa.me/${intl}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;
}
