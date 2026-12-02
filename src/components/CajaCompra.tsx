import Link from "next/link";
import type { AnuncioPublico } from "@/lib/types";
import { precioArs, precioUsd } from "@/lib/format";
import { desgloseCompra, pct, TARIFAS } from "@/lib/tarifas";

/**
 * Resumen de la compra con pago protegido: qué paga el comprador según quién
 * vende (particular o tienda) y qué recibe el vendedor. Las cifras salen de
 * `TARIFAS`, las mismas del plan de negocio.
 */
export function CajaCompra({ anuncio }: { anuncio: AnuncioPublico }) {
  const tipo = anuncio.contacto.tipo ?? "particular";
  const d = desgloseCompra(anuncio.precioUsd, tipo);

  return (
    <div className="rounded-2xl border border-marca-200 bg-marca-50/60 p-4 dark:border-marca-800 dark:bg-marca-900/20">
      <p className="flex items-center gap-2 text-sm font-semibold text-marca-800 dark:text-marca-200">
        <span aria-hidden>🛡️</span> Compra con pago protegido
      </p>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-texto-suave">Precio</dt>
          <dd className="font-medium text-texto">{precioUsd(d.precio)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-texto-suave">
            {tipo === "tienda"
              ? "Pago protegido"
              : `Pago protegido (${pct(TARIFAS.pagoProtegido)} + ${precioUsd(TARIFAS.pagoProtegidoFijoUsd)})`}
          </dt>
          <dd className="font-medium text-texto">
            {tipo === "tienda" ? "Sin cargo para vos" : precioUsd(d.cargoComprador)}
          </dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-marca-200 pt-1.5 dark:border-marca-800">
          <dt className="font-semibold text-texto">Total</dt>
          <dd className="text-right">
            <span className="font-display font-bold text-texto">{precioUsd(d.total)}</span>
            <span className="block text-xs text-texto-suave">≈ $ {precioArs(d.total)} si pagás en pesos</span>
          </dd>
        </div>
      </dl>
      <Link href={`/comprar/${anuncio.slug}`} className="boton-primario mt-4 w-full py-3 text-base">
        Comprar con pago protegido
      </Link>
      <p className="mt-2 text-xs leading-relaxed text-texto-suave">
        Tu plata queda guardada hasta que confirmás que recibiste.{" "}
        {tipo === "tienda"
          ? `La tienda paga una comisión del ${pct(TARIFAS.comisionTienda)} + IVA.`
          : "El vendedor no paga comisión."}{" "}
        <Link href="/seguridad" className="font-semibold text-marca-700 hover:underline dark:text-marca-300">
          Cómo funciona
        </Link>
      </p>
    </div>
  );
}

/** Barra fija con el total y el botón de compra, encima de las pestañas en el celular. */
export function BarraCompraMovil({ anuncio }: { anuncio: AnuncioPublico }) {
  const d = desgloseCompra(anuncio.precioUsd, anuncio.contacto.tipo ?? "particular");
  return (
    <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-borde bg-superficie/95 px-4 py-3 backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-texto-suave">Total con pago protegido</p>
          <p className="font-display text-lg font-extrabold text-texto">{precioUsd(d.total)}</p>
        </div>
        <Link href={`/comprar/${anuncio.slug}`} className="boton-primario px-5">
          Comprar
        </Link>
      </div>
    </div>
  );
}
