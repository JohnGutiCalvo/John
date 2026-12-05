/**
 * Tipos y reglas compartidas por la billetera en cliente y servidor.
 * Los montos viajan y se guardan en centavos de dólar (enteros) para que
 * sumar y restar nunca acumule errores de coma flotante.
 */

export type TipoMovimiento = "carga" | "envio" | "recibo";

export interface Movimiento {
  id: string;
  tipo: TipoMovimiento;
  /** Siempre positivo; el signo lo da el tipo. */
  centavos: number;
  concepto: string;
  /** Alias y nombre de la otra billetera (vacío en las cargas). */
  contraparteAlias?: string;
  contraparteNombre?: string;
  cobroId?: string;
  fecha: string;
}

/** Lo que ve el dueño de la billetera. */
export interface BilleteraPrivada {
  id: string;
  alias: string;
  nombre: string;
  saldoCentavos: number;
  creadaEn: string;
  movimientos: Movimiento[];
}

/** Lo que ve cualquiera que escanea un QR. */
export interface BilleteraPublica {
  alias: string;
  nombre: string;
}

export type EstadoCobro = "pendiente" | "pagado" | "vencido";

export interface CobroPublico {
  id: string;
  alias: string;
  nombre: string;
  centavos: number;
  concepto: string;
  estado: EstadoCobro;
  creadoEn: string;
  venceEn: string;
  pagadoEn?: string;
  pagadoPorNombre?: string;
}

export const LIMITES = {
  /** Monto mínimo y máximo de un cobro o envío. */
  minCentavos: 1,
  maxCentavos: 1_000_000, // US$ 10.000
  /** Carga de demostración: tope por carga y saldo máximo. */
  cargaMaxCentavos: 50_000, // US$ 500
  saldoMaxCentavos: 2_000_000, // US$ 20.000
  /** Un cobro QR vale por 30 minutos. */
  vigenciaCobroMin: 30,
  /** Movimientos que se conservan por billetera. */
  historial: 100,
  conceptoMax: 60,
  nombreMax: 40,
} as const;

export const ALIAS_VALIDO = /^[a-z]+\.[a-z]+\.\d{2,3}$/;

/** "12,5" o "12.50" → 1250. Devuelve null si no es un monto válido. */
export function aCentavos(texto: string | number): number | null {
  const limpio = String(texto).trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(limpio)) return null;
  const centavos = Math.round(Number(limpio) * 100);
  return Number.isSafeInteger(centavos) ? centavos : null;
}

export function usd(centavos: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(centavos / 100);
}

/** Errores de negocio que la API traduce a un código HTTP y un mensaje claro. */
export class ErrorBilletera extends Error {
  constructor(
    public readonly codigo:
      | "no-autorizado"
      | "no-encontrado"
      | "saldo-insuficiente"
      | "invalido"
      | "ya-pagado"
      | "vencido"
      | "conflicto",
    mensaje: string,
  ) {
    super(mensaje);
  }

  get status(): number {
    switch (this.codigo) {
      case "no-autorizado":
        return 401;
      case "no-encontrado":
        return 404;
      case "invalido":
        return 422;
      case "saldo-insuficiente":
        return 402;
      default:
        return 409;
    }
  }
}
