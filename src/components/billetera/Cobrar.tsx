"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { billeteraApi } from "@/lib/billetera-cliente";
import { aCentavos, LIMITES, usd, type CobroPublico } from "@/lib/billetera-tipos";
import { CodigoQR } from "./CodigoQR";
import { CrearBilletera } from "./PanelBilletera";
import { useBilletera } from "./useBilletera";

/** Genera un QR con monto fijo y espera a que alguien lo pague. */
export function Cobrar() {
  const { estado, crear } = useBilletera();
  const [monto, setMonto] = useState("");
  const [concepto, setConcepto] = useState("");
  const [cobro, setCobro] = useState<CobroPublico | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  // Mientras el cobro esté pendiente, consulta cada 2,5 s si ya lo pagaron.
  useEffect(() => {
    if (!cobro || cobro.estado !== "pendiente") return;
    const intervalo = window.setInterval(async () => {
      try {
        const actual = await billeteraApi.cobro(cobro.id);
        if (actual.estado !== "pendiente") setCobro(actual);
      } catch {
        /* sin conexión momentánea: reintenta en el próximo ciclo */
      }
    }, 2500);
    return () => window.clearInterval(intervalo);
  }, [cobro]);

  if (estado.fase === "cargando") return <div className="h-72 animate-pulse rounded-3xl bg-superficie-2" />;
  if (estado.fase !== "lista") {
    return (
      <div className="tarjeta p-6">
        <p className="text-sm text-texto-suave">Para cobrar necesitás una billetera.</p>
        <CrearBilletera onCrear={crear} compacto />
      </div>
    );
  }
  const { auth } = estado;

  async function generar(e: React.FormEvent) {
    e.preventDefault();
    const centavos = aCentavos(monto);
    if (!centavos) {
      setError("Escribí un monto válido, por ejemplo 25 o 12,50.");
      return;
    }
    setOcupado(true);
    setError(null);
    try {
      setCobro(await billeteraApi.crearCobro(auth, centavos, concepto));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  if (cobro) {
    const url = `${window.location.origin}/pagar/${cobro.id}`;
    if (cobro.estado === "pagado") {
      return (
        <div className="tarjeta p-8 text-center">
          <span aria-hidden className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-marca-600 text-3xl text-white">
            ✓
          </span>
          <h2 className="mt-4 text-2xl font-bold text-texto">¡Cobraste {usd(cobro.centavos)}!</h2>
          <p className="mt-1 text-texto-suave">
            {cobro.pagadoPorNombre} te pagó · {cobro.concepto}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setCobro(null)} className="boton-primario">
              Nuevo cobro
            </button>
            <Link href="/billetera" className="boton-secundario">
              Ver mi saldo
            </Link>
          </div>
        </div>
      );
    }
    return (
      <div className="tarjeta p-6 text-center sm:p-8">
        <p className="text-sm text-texto-suave">Mostrale este código a quien te paga</p>
        <p className="font-display mt-1 text-4xl font-extrabold text-texto">{usd(cobro.centavos)}</p>
        <p className="text-sm text-texto-suave">{cobro.concepto}</p>
        <div className={`mx-auto mt-5 max-w-[280px] ${cobro.estado === "vencido" ? "opacity-30" : ""}`}>
          <CodigoQR valor={url} etiqueta={`Código QR para pagar ${usd(cobro.centavos)} a ${cobro.nombre}`} />
        </div>
        {cobro.estado === "vencido" ? (
          <p className="mt-4 font-semibold text-rose-500">Este QR venció. Generá uno nuevo.</p>
        ) : (
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-marca-700 dark:text-marca-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-marca-500" />
            Esperando el pago… (vale {LIMITES.vigenciaCobroMin} min)
          </p>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => navigator.clipboard?.writeText(url)} className="boton-secundario">
            Copiar link de pago
          </button>
          <button type="button" onClick={() => setCobro(null)} className="boton-fantasma">
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={generar} className="tarjeta p-6 sm:p-8">
      <label htmlFor="monto-cobro" className="etiqueta">
        ¿Cuánto cobrás?
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-2xl font-bold text-texto-suave">
          US$
        </span>
        <input
          id="monto-cobro"
          className="campo py-4 pl-20 font-display text-3xl font-bold"
          inputMode="decimal"
          placeholder="0,00"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          autoFocus
          required
        />
      </div>
      <label htmlFor="concepto-cobro" className="etiqueta mt-5">
        Concepto <span className="font-normal text-texto-suave">(opcional)</span>
      </label>
      <input
        id="concepto-cobro"
        className="campo"
        maxLength={LIMITES.conceptoMax}
        placeholder="Ej.: 2 cafés y medialunas"
        value={concepto}
        onChange={(e) => setConcepto(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={ocupado || !monto} className="boton-primario mt-6 w-full py-3 text-base">
        {ocupado ? "Generando…" : "Generar QR de cobro"}
      </button>
      <p className="mt-3 text-center text-xs text-texto-suave">Cobrás en dólar digital, sin comisión en la demo.</p>
    </form>
  );
}
