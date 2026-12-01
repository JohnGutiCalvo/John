"use client";

import Link from "next/link";
import { useState } from "react";
import type { AnuncioPublico } from "@/lib/types";
import { precioArs, precioUsd } from "@/lib/format";
import { desgloseCompra, pct, TARIFAS } from "@/lib/tarifas";

type Medio = "transferencia" | "tarjeta" | "billetera" | "cripto";
type Entrega = "envio" | "mano";

const MEDIOS: { valor: Medio; titulo: string; texto: string }[] = [
  { valor: "transferencia", titulo: "Transferencia o QR en pesos", texto: "Pagás en pesos y lo convertimos a dólar digital al momento." },
  { valor: "billetera", titulo: "Billetera socia", texto: "Pagá con el saldo de tu billetera virtual, sin salir de la app." },
  { valor: "tarjeta", titulo: "Tarjeta de débito o crédito", texto: "En pesos. Cuotas solo si la tienda las ofrece." },
  { valor: "cripto", titulo: "Dólar digital (USDC o USDT)", texto: "Pagás directo en dólares digitales, sin cambio de moneda." },
];

export function CheckoutDemo({ anuncio }: { anuncio: AnuncioPublico }) {
  const tipo = anuncio.contacto.tipo ?? "particular";
  const [medio, setMedio] = useState<Medio>("transferencia");
  const [entrega, setEntrega] = useState<Entrega>("envio");
  const [exterior, setExterior] = useState(false);
  const [confirmado, setConfirmado] = useState(false);

  const d = desgloseCompra(anuncio.precioUsd, tipo);
  const cargoExterior = exterior ? Math.round(anuncio.precioUsd * TARIFAS.ventaInternacional * 100) / 100 : 0;
  const total = Math.round((d.total + cargoExterior) * 100) / 100;
  const pagaEnPesos = !exterior && medio !== "cripto";

  const liberacion =
    tipo === "tienda"
      ? "La tienda cobra según su nivel: a los 12 días de la entrega si es nueva (cubre tus 10 días para arrepentirte), o antes si es una tienda verificada."
      : "El vendedor cobra cuando confirmás que lo recibiste, o a las 72 horas de la entrega si no hiciste ningún reclamo.";

  if (confirmado) {
    const pasos = [
      { t: "Pagada", x: `Tu pago de ${precioUsd(total)} queda guardado. El vendedor todavía no lo recibe.` },
      { t: "Enviada", x: entrega === "envio" ? "El vendedor despacha y carga el número de seguimiento." : "Acordás la entrega en mano." },
      { t: "Entregada", x: entrega === "envio" ? "El correo confirma la entrega." : "Al recibir, le das al vendedor tu código de entrega." },
      { t: "Plazo para reclamar", x: liberacion },
      { t: "Liberada", x: tipo === "tienda" ? `La tienda recibe ${precioUsd(d.netoVendedor)} (descontada su comisión del ${pct(TARIFAS.comisionTienda)}).` : `El vendedor recibe ${precioUsd(d.netoVendedor)}, sin comisión, en dólares digitales.` },
    ];
    return (
      <div className="tarjeta p-6 sm:p-8">
        <span className="insignia bg-moneda text-[#13201a]">Demostración</span>
        <h2 className="mt-3 text-2xl font-bold text-texto">Así seguiría tu compra</h2>
        <p className="mt-1 text-sm text-texto-suave">
          Todavía no se procesan pagos: esto muestra cómo funcionará el pago protegido.
        </p>
        <ol className="mt-6 space-y-5">
          {pasos.map((p, i) => (
            <li key={p.t} className="flex gap-4">
              <span
                aria-hidden
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  i === 0 ? "bg-marca-600 text-white" : "bg-superficie-2 text-texto-suave"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-texto">{p.t}</p>
                <p className="text-sm leading-relaxed text-texto-suave">{p.x}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-superficie-2 p-4 text-sm leading-relaxed text-texto-suave">
          <strong className="text-texto">Si algo sale mal:</strong> abrís un reclamo desde la orden, la
          liberación se congela y, si no llega o no es lo que se describió, te devolvemos la plata.
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/anuncios/${anuncio.slug}`} className="boton-secundario">
            Volver al anuncio
          </Link>
          <Link href="/seguridad" className="boton-fantasma">
            Cómo funciona el pago protegido
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <section className="tarjeta p-6">
          <h2 className="text-lg font-bold text-texto">1. ¿Cómo querés pagar?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {MEDIOS.map((m) => {
              const activo = medio === m.valor;
              const bloqueado = exterior && m.valor !== "cripto";
              return (
                <button
                  key={m.valor}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  disabled={bloqueado}
                  onClick={() => setMedio(m.valor)}
                  className={`rounded-2xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    activo
                      ? "border-marca-500 bg-marca-50 ring-2 ring-marca-500/30 dark:bg-marca-900/30"
                      : "border-borde bg-superficie hover:bg-superficie-2"
                  }`}
                >
                  <span className="block font-semibold text-texto">{m.titulo}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-texto-suave">{m.texto}</span>
                </button>
              );
            })}
          </div>
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-borde p-4">
            <input
              type="checkbox"
              checked={exterior}
              onChange={(e) => {
                setExterior(e.target.checked);
                if (e.target.checked) setMedio("cripto");
              }}
              className="mt-1 h-4 w-4 accent-[#00804a]"
            />
            <span>
              <span className="block font-semibold text-texto">Compro desde fuera de Argentina</span>
              <span className="block text-xs leading-relaxed text-texto-suave">
                Pagás en dólares digitales y se suma un cargo por venta internacional del{" "}
                {pct(TARIFAS.ventaInternacional)}. El envío es por courier.
              </span>
            </span>
          </label>
        </section>

        <section className="tarjeta p-6">
          <h2 className="text-lg font-bold text-texto">2. ¿Cómo lo recibís?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(
              [
                { v: "envio", t: "Envío con seguimiento", x: "El costo del envío lo cotiza el vendedor. Sin seguimiento no hay protección." },
                { v: "mano", t: "Entrega en mano", x: "Al recibir, le das al vendedor el código de la app. Sin código, la compra no queda protegida." },
              ] as const
            ).map((o) => {
              const activo = entrega === o.v;
              return (
                <button
                  key={o.v}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  disabled={exterior && o.v === "mano"}
                  onClick={() => setEntrega(o.v)}
                  className={`rounded-2xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    activo
                      ? "border-marca-500 bg-marca-50 ring-2 ring-marca-500/30 dark:bg-marca-900/30"
                      : "border-borde bg-superficie hover:bg-superficie-2"
                  }`}
                >
                  <span className="block font-semibold text-texto">{o.t}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-texto-suave">{o.x}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="tarjeta p-6">
          <h2 className="text-lg font-bold text-texto">Resumen</h2>
          <p className="mt-1 line-clamp-2 text-sm text-texto-suave">{anuncio.titulo}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-texto-suave">Precio</dt>
              <dd className="text-texto">{precioUsd(d.precio)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-texto-suave">Pago protegido</dt>
              <dd className="text-texto">{tipo === "tienda" ? "Sin cargo" : precioUsd(d.cargoComprador)}</dd>
            </div>
            {exterior && (
              <div className="flex justify-between gap-3">
                <dt className="text-texto-suave">Venta internacional ({pct(TARIFAS.ventaInternacional)})</dt>
                <dd className="text-texto">{precioUsd(cargoExterior)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3 border-t border-borde pt-2">
              <dt className="font-semibold text-texto">Total</dt>
              <dd className="font-display text-lg font-bold text-texto">{precioUsd(total)}</dd>
            </div>
            {pagaEnPesos && (
              <p className="text-right text-xs text-texto-suave">
                Pagás ≈ $ {precioArs(total)} en pesos, a la cotización del momento.
              </p>
            )}
          </dl>
          <button type="button" onClick={() => setConfirmado(true)} className="boton-primario mt-5 w-full py-3 text-base">
            Pagar {precioUsd(total)}
          </button>
          <p className="mt-3 text-xs leading-relaxed text-texto-suave">
            Versión de demostración: no se cobra nada. En producción, el pago lo procesa un PSP
            registrado ante el BCRA y la conversión a dólar digital, un PSAV registrado ante la CNV.
          </p>
        </div>
      </aside>
    </div>
  );
}
