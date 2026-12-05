"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { billeteraApi, ErrorApi } from "@/lib/billetera-cliente";
import { aCentavos, LIMITES, usd, type BilleteraPrivada, type CobroPublico } from "@/lib/billetera-tipos";
import { CrearBilletera } from "./PanelBilletera";
import { useBilletera } from "./useBilletera";

type Destinatario = { alias: string; nombre: string };

/** Pago de un cobro con monto fijo (QR dinámico). */
export function PagarCobro({ id }: { id: string }) {
  const [cobro, setCobro] = useState<CobroPublico | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    billeteraApi
      .cobro(id)
      .then(setCobro)
      .catch((e: Error) => setError(e.message));
  }, [id]);

  if (error) return <Problema titulo="No pudimos abrir este cobro" texto={error} />;
  if (!cobro) return <div className="h-72 animate-pulse rounded-3xl bg-superficie-2" />;
  if (cobro.estado === "pagado") {
    return <Problema titulo="Este cobro ya fue pagado" texto={`${cobro.nombre} ya recibió ${usd(cobro.centavos)}.`} />;
  }
  if (cobro.estado === "vencido") {
    return <Problema titulo="Este QR venció" texto={`Pedile a ${cobro.nombre} que genere uno nuevo.`} />;
  }

  return (
    <Confirmar
      destinatario={cobro}
      centavosFijos={cobro.centavos}
      conceptoFijo={cobro.concepto}
      pagar={(auth) => billeteraApi.pagarCobro(auth, cobro.id).then((r) => r.billetera)}
    />
  );
}

/** Pago a un QR fijo: el comercio muestra su alias y el que paga escribe el monto. */
export function PagarAlias({ alias }: { alias: string }) {
  const [destino, setDestino] = useState<Destinatario | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    billeteraApi
      .alias(alias)
      .then(setDestino)
      .catch((e: Error) => setError(e.message));
  }, [alias]);

  if (error) return <Problema titulo="No encontramos esa billetera" texto={error} />;
  if (!destino) return <div className="h-72 animate-pulse rounded-3xl bg-superficie-2" />;
  return (
    <Confirmar
      destinatario={destino}
      pagar={(auth, centavos, concepto) => billeteraApi.enviar(auth, destino.alias, centavos, concepto)}
    />
  );
}

function Confirmar({
  destinatario,
  centavosFijos,
  conceptoFijo,
  pagar,
}: {
  destinatario: Destinatario;
  centavosFijos?: number;
  conceptoFijo?: string;
  pagar: (auth: { id: string; token: string }, centavos: number, concepto: string) => Promise<BilleteraPrivada>;
}) {
  const { estado, crear, actualizar } = useBilletera();
  const [monto, setMonto] = useState("");
  const [concepto, setConcepto] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [pagado, setPagado] = useState<number | null>(null);

  const centavos = centavosFijos ?? aCentavos(monto);
  const inicial = destinatario.nombre.trim().charAt(0).toUpperCase();

  if (pagado !== null) {
    return (
      <div className="tarjeta p-8 text-center">
        <span aria-hidden className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-marca-600 text-3xl text-white">
          ✓
        </span>
        <h2 className="mt-4 text-2xl font-bold text-texto">Pagaste {usd(pagado)}</h2>
        <p className="mt-1 text-texto-suave">a {destinatario.nombre}</p>
        {estado.fase === "lista" && (
          <p className="mt-4 text-sm text-texto-suave">Te quedan {usd(estado.billetera.saldoCentavos)}</p>
        )}
        <Link href="/billetera" className="boton-primario mt-6">
          Volver a mi billetera
        </Link>
      </div>
    );
  }

  async function confirmar(e: React.FormEvent) {
    e.preventDefault();
    if (estado.fase !== "lista") return;
    if (!centavos) {
      setError("Escribí un monto válido, por ejemplo 25 o 12,50.");
      return;
    }
    setOcupado(true);
    setError(null);
    try {
      const billetera = await pagar(estado.auth, centavos, concepto);
      actualizar(billetera);
      setPagado(centavos);
    } catch (err) {
      setError(
        err instanceof ErrorApi && err.codigo === "saldo-insuficiente"
          ? "No te alcanza el saldo. Cargá saldo de prueba desde tu billetera."
          : (err as Error).message,
      );
    } finally {
      setOcupado(false);
    }
  }

  const sinSaldo = estado.fase === "lista" && centavos !== null && centavos > estado.billetera.saldoCentavos;

  return (
    <form onSubmit={confirmar} className="tarjeta overflow-hidden">
      <div className="flex items-center gap-4 border-b border-borde bg-superficie-2 p-6">
        <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-marca-600 font-display text-2xl font-bold text-white">
          {inicial}
        </span>
        <div className="min-w-0">
          <p className="text-sm text-texto-suave">Vas a pagarle a</p>
          <p className="truncate text-xl font-bold text-texto">{destinatario.nombre}</p>
          <p className="text-xs text-texto-suave">{destinatario.alias}</p>
        </div>
      </div>

      <div className="p-6">
        {centavosFijos ? (
          <div className="text-center">
            <p className="font-display text-5xl font-extrabold text-texto">{usd(centavosFijos)}</p>
            {conceptoFijo && <p className="mt-1 text-texto-suave">{conceptoFijo}</p>}
          </div>
        ) : (
          <>
            <label htmlFor="monto-pago" className="etiqueta">
              Monto
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-2xl font-bold text-texto-suave">
                US$
              </span>
              <input
                id="monto-pago"
                className="campo py-4 pl-20 font-display text-3xl font-bold"
                inputMode="decimal"
                placeholder="0,00"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                autoFocus
              />
            </div>
            <label htmlFor="concepto-pago" className="etiqueta mt-4">
              Concepto <span className="font-normal text-texto-suave">(opcional)</span>
            </label>
            <input
              id="concepto-pago"
              className="campo"
              maxLength={LIMITES.conceptoMax}
              value={concepto}
              onChange={(e) => setConcepto(e.target.value)}
              placeholder="Ej.: almuerzo"
            />
          </>
        )}

        {estado.fase === "cargando" && <div className="mt-6 h-12 animate-pulse rounded-full bg-superficie-2" />}
        {(estado.fase === "sin-billetera" || estado.fase === "error") && (
          <div className="mt-6 rounded-2xl border border-borde p-4">
            <p className="text-sm font-semibold text-texto">Para pagar, primero abrí tu billetera</p>
            <CrearBilletera onCrear={crear} compacto />
          </div>
        )}
        {estado.fase === "lista" && (
          <>
            <p className={`mt-6 text-center text-sm ${sinSaldo ? "font-semibold text-rose-500" : "text-texto-suave"}`}>
              Tu saldo: {usd(estado.billetera.saldoCentavos)}
              {sinSaldo && " · no alcanza"}
            </p>
            {error && <p className="error justify-center">{error}</p>}
            <button
              type="submit"
              disabled={ocupado || !centavos || sinSaldo}
              className="boton-primario mt-4 w-full py-3.5 text-base"
            >
              {ocupado ? "Pagando…" : centavos ? `Pagar ${usd(centavos)}` : "Pagar"}
            </button>
            {sinSaldo && (
              <Link href="/billetera" className="boton-fantasma mt-2 w-full">
                Cargar saldo
              </Link>
            )}
          </>
        )}
      </div>
    </form>
  );
}

function Problema({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="tarjeta p-8 text-center">
      <h2 className="text-xl font-bold text-texto">{titulo}</h2>
      <p className="mt-2 text-texto-suave">{texto}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/billetera/escanear" className="boton-primario">
          Escanear otro QR
        </Link>
        <Link href="/billetera" className="boton-secundario">
          Mi billetera
        </Link>
      </div>
    </div>
  );
}
