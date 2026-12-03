// Copia de src/lib/tarifas.ts de la web. Si cambia una tarifa, cambiala en los dos lugares.
/**
 * Tarifas del modelo de negocio de DolarShop (plan de negocio v2.1).
 * Un único lugar para que la web, el checkout de demostración y la página de
 * precios muestren siempre los mismos números.
 */
export const TARIFAS = {
  /** Pago protegido que paga el comprador en compras a particulares (IVA incluido). */
  pagoProtegido: 0.05,
  pagoProtegidoFijoUsd: 0.5,
  /** Comisión a tiendas (B2C), más IVA. */
  comisionTienda: 0.07,
  /** Comisión mayorista (B2B), más IVA. */
  comisionMayorista: 0.025,
  /** Cobro anticipado a tiendas, más IVA, y referencia de mercado. */
  cobroAnticipado: 0.025,
  cobroAnticipadoMercado: 0.03,
  /** Cargo por venta al exterior, lo paga el comprador. */
  ventaInternacional: 0.015,
  /** Plan Pro para tiendas, USD por mes. */
  planProUsd: 20,
  /** Días sin comisión para tiendas nuevas. */
  diasGratisTienda: 30,
  /** Comisión de referencia de Mercado Libre para comparar. */
  mercadoLibreMin: 0.12,
  mercadoLibreMax: 0.17,
} as const;

export type TipoVendedor = "particular" | "tienda";

export interface Desglose {
  precio: number;
  cargoComprador: number;
  total: number;
  /** Qué paga el vendedor (informativo). */
  comisionVendedor: number;
  netoVendedor: number;
}

const redondear = (v: number) => Math.round(v * 100) / 100;

/** Cuánto paga el comprador y cuánto recibe el vendedor en una compra protegida. */
export function desgloseCompra(precio: number, tipo: TipoVendedor = "particular"): Desglose {
  if (tipo === "tienda") {
    const comision = redondear(precio * TARIFAS.comisionTienda);
    return {
      precio,
      cargoComprador: 0,
      total: precio,
      comisionVendedor: comision,
      netoVendedor: redondear(precio - comision),
    };
  }
  const cargo = redondear(precio * TARIFAS.pagoProtegido + TARIFAS.pagoProtegidoFijoUsd);
  return {
    precio,
    cargoComprador: cargo,
    total: redondear(precio + cargo),
    comisionVendedor: 0,
    netoVendedor: precio,
  };
}

export const pct = (v: number) =>
  `${(v * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })} %`;
