"use client";

import Link from "next/link";
import { useState } from "react";
import { billeteraApi, type Credenciales } from "@/lib/billetera-cliente";
import { aCentavos, LIMITES, usd, type BilleteraPrivada, type Movimiento } from "@/lib/billetera-tipos";
import { haceCuanto, precioArs } from "@/lib/format";
import { CodigoQR } from "./CodigoQR";
import { useBilletera } from "./useBilletera";

export function PanelBilletera() {
  const { estado, crear, actualizar, refrescar } = useBilletera();

  if (estado.fase === "cargando") return <Esqueleto />;
  if (estado.fase === "error") {
    return (
      <div className="tarjeta p-6 text-center">
        <p className="text-texto">{estado.mensaje}</p>
        <button type="button" onClick={refrescar} className="boton-secundario mt-4">
          Reintentar
        </button>
      </div>
    );
  }
  if (estado.fase === "sin-billetera") return <CrearBilletera onCrear={crear} />;
  return <Billetera auth={estado.auth} billetera={estado.billetera} onCambio={actualizar} onRefrescar={refrescar} />;
}

function Esqueleto() {
  return <div className="h-56 animate-pulse rounded-3xl bg-superficie-2" aria-label="Cargando billetera" />;
}

export function CrearBilletera({ onCrear, compacto = false }: { onCrear: (nombre: string) => Promise<void>; compacto?: boolean }) {
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setOcupado(true);
    setError(null);
    try {
      await onCrear(nombre);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <form onSubmit={enviar} className={compacto ? "" : "tarjeta p-6 sm:p-8"}>
      {!compacto && (
        <>
          <span aria-hidden className="grid h-14 w-14 place-items-center rounded-2xl bg-marca-600 text-3xl text-white">
            💵
          </span>
          <h2 className="mt-4 text-2xl font-bold text-texto">Abrí tu billetera en dólares</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-texto-suave">
            Cobrá y pagá con QR en dólar digital. Sin cuenta ni papeles: la billetera queda guardada en este
            dispositivo.
          </p>
        </>
      )}
      <label htmlFor="nombre-billetera" className="etiqueta mt-6">
        ¿Cómo te llamás?
      </label>
      <input
        id="nombre-billetera"
        className={`campo ${error ? "campo-error" : ""}`}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        maxLength={LIMITES.nombreMax}
        placeholder="Ej.: Ana o Kiosco Don Pepe"
        autoComplete="name"
        required
      />
      <p className="ayuda">Es lo que ve la otra persona cuando le pagás o te paga.</p>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={ocupado || nombre.trim().length < 2} className="boton-primario mt-5 w-full py-3 text-base">
        {ocupado ? "Creando…" : "Crear mi billetera"}
      </button>
    </form>
  );
}

type Panel = null | "mi-qr" | "cargar";

function Billetera({
  auth,
  billetera,
  onCambio,
  onRefrescar,
}: {
  auth: Credenciales;
  billetera: BilleteraPrivada;
  onCambio: (b: BilleteraPrivada) => void;
  onRefrescar: () => Promise<void>;
}) {
  const [panel, setPanel] = useState<Panel>(null);
  const alternar = (p: Panel) => setPanel((actual) => (actual === p ? null : p));

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-marca-600 to-marca-800 p-6 text-white shadow-lg shadow-marca-900/20 sm:p-8">
        <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-moneda/20" />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white/80">Hola, {billetera.nombre}</p>
            <span className="insignia bg-moneda text-[#13201a]">Demo</span>
          </div>
          <p className="mt-4 text-sm text-white/80">Saldo disponible</p>
          <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{usd(billetera.saldoCentavos)}</p>
          <p className="mt-1 text-sm text-white/70">≈ $ {precioArs(billetera.saldoCentavos / 100)} pesos · dólar digital</p>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(billetera.alias)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/25"
            title="Copiar alias"
          >
            Alias: {billetera.alias}
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a1 1 0 0 1 1-1h10" />
            </svg>
          </button>
        </div>
      </section>

      <nav aria-label="Acciones de la billetera" className="grid grid-cols-4 gap-2 sm:gap-3">
        <Accion href="/billetera/escanear" texto="Pagar" icono={<IconoEscanear />} destacada />
        <Accion href="/billetera/cobrar" texto="Cobrar" icono={<IconoCobrar />} />
        <Accion onClick={() => alternar("mi-qr")} activa={panel === "mi-qr"} texto="Mi QR" icono={<IconoQr />} />
        <Accion onClick={() => alternar("cargar")} activa={panel === "cargar"} texto="Cargar" icono={<IconoMas />} />
      </nav>

      {panel === "mi-qr" && <MiQr alias={billetera.alias} nombre={billetera.nombre} />}
      {panel === "cargar" && (
        <Cargar
          auth={auth}
          onListo={(b) => {
            onCambio(b);
            setPanel(null);
          }}
        />
      )}

      <section className="tarjeta p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-texto">Movimientos</h2>
          <button type="button" onClick={onRefrescar} className="boton-fantasma px-3 py-1.5 text-xs">
            Actualizar
          </button>
        </div>
        {billetera.movimientos.length === 0 ? (
          <p className="mt-4 text-sm text-texto-suave">
            Todavía no hay movimientos. Cargá saldo de prueba o mostrá tu QR para cobrar.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-borde">
            {billetera.movimientos.map((m) => (
              <FilaMovimiento key={m.id} m={m} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Accion({
  texto,
  icono,
  href,
  onClick,
  destacada = false,
  activa = false,
}: {
  texto: string;
  icono: React.ReactNode;
  href?: string;
  onClick?: () => void;
  destacada?: boolean;
  activa?: boolean;
}) {
  const clase = `flex flex-col items-center gap-2 rounded-2xl border p-3 text-sm font-semibold transition sm:p-4 ${
    destacada
      ? "border-transparent bg-moneda text-[#13201a] hover:bg-moneda-oscuro"
      : activa
        ? "border-marca-500 bg-marca-50 text-marca-700 dark:bg-marca-900/30 dark:text-marca-300"
        : "border-borde bg-superficie text-texto hover:bg-superficie-2"
  }`;
  if (href) {
    return (
      <Link href={href} className={clase}>
        {icono}
        {texto}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-expanded={activa} className={clase}>
      {icono}
      {texto}
    </button>
  );
}

function MiQr({ alias, nombre }: { alias: string; nombre: string }) {
  const url = typeof window === "undefined" ? "" : `${window.location.origin}/pagar/a/${alias}`;
  return (
    <section className="tarjeta grid gap-6 p-6 sm:grid-cols-[220px_1fr] sm:items-center">
      <div className="mx-auto w-full max-w-[220px]">{url && <CodigoQR valor={url} etiqueta={`Código QR para pagarle a ${nombre}`} />}</div>
      <div>
        <h2 className="text-lg font-bold text-texto">Tu QR fijo</h2>
        <p className="mt-1 text-sm leading-relaxed text-texto-suave">
          Imprimilo o mostralo en el mostrador: quien lo escanee elige cuánto pagarte. Para un monto exacto,
          usá <Link href="/billetera/cobrar" className="font-semibold text-marca-700 underline dark:text-marca-400">Cobrar</Link>.
        </p>
        <p className="mt-3 break-all rounded-xl bg-superficie-2 px-3 py-2 font-mono text-xs text-texto-suave">{url}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => navigator.clipboard?.writeText(url)} className="boton-secundario">
            Copiar link
          </button>
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              type="button"
              onClick={() => navigator.share({ title: `Pagale a ${nombre}`, text: `Pagame en dólares con DolarShop: ${alias}`, url }).catch(() => {})}
              className="boton-secundario"
            >
              Compartir
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

const CARGAS_RAPIDAS = [1000, 5000, 10000, 25000];

function Cargar({ auth, onListo }: { auth: Credenciales; onListo: (b: BilleteraPrivada) => void }) {
  const [monto, setMonto] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function cargar(centavos: number | null) {
    if (!centavos) {
      setError("Escribí un monto válido, por ejemplo 25 o 12,50.");
      return;
    }
    setOcupado(true);
    setError(null);
    try {
      onListo(await billeteraApi.cargar(auth, centavos));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className="tarjeta p-6">
      <h2 className="text-lg font-bold text-texto">Cargar saldo de prueba</h2>
      <p className="mt-1 text-sm text-texto-suave">
        En la versión real cargás pesos por transferencia y se convierten a dólar digital (USDC/USDT) al
        instante. Acá el saldo es ficticio, hasta {usd(LIMITES.cargaMaxCentavos)} por carga.
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {CARGAS_RAPIDAS.map((c) => (
          <button key={c} type="button" disabled={ocupado} onClick={() => cargar(c)} className="boton-secundario px-2">
            {usd(c).replace(",00", "")}
          </button>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          cargar(aCentavos(monto));
        }}
      >
        <label htmlFor="monto-carga" className="sr-only">
          Otro monto en dólares
        </label>
        <input
          id="monto-carga"
          className="campo"
          inputMode="decimal"
          placeholder="Otro monto (US$)"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />
        <button type="submit" disabled={ocupado || !monto} className="boton-primario shrink-0">
          Cargar
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

function FilaMovimiento({ m }: { m: Movimiento }) {
  const entra = m.tipo !== "envio";
  const titulo =
    m.tipo === "carga" ? "Carga de saldo" : m.tipo === "envio" ? `Pagaste a ${m.contraparteNombre}` : `Te pagó ${m.contraparteNombre}`;
  return (
    <li className="flex items-center gap-3 py-3">
      <span
        aria-hidden
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg ${
          entra ? "bg-marca-50 text-marca-700 dark:bg-marca-900/40 dark:text-marca-300" : "bg-superficie-2 text-texto-suave"
        }`}
      >
        {m.tipo === "carga" ? "+" : entra ? "↓" : "↑"}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-texto">{titulo}</p>
        <p className="truncate text-xs text-texto-suave">
          {m.tipo === "carga" ? "Dólar digital" : m.concepto} · {haceCuanto(m.fecha)}
        </p>
      </div>
      <p className={`font-display shrink-0 font-bold ${entra ? "text-marca-700 dark:text-marca-400" : "text-texto"}`}>
        {entra ? "+" : "−"}
        {usd(m.centavos)}
      </p>
    </li>
  );
}

const trazo = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function IconoEscanear() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />
    </svg>
  );
}

function IconoCobrar() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
      <path d="M12 3v18M16.5 7.5C16 6 14.3 5 12 5c-2.8 0-4.5 1.4-4.5 3.3 0 4.4 9 2.6 9 7 0 2-1.8 3.7-4.5 3.7-2.4 0-4.2-1.1-4.7-2.8" />
    </svg>
  );
}

function IconoQr() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3M21 14v.01M14 21h.01M17 21h4v-4" />
    </svg>
  );
}

function IconoMas() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}
