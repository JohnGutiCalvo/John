import Link from "next/link";
import type { Metadata } from "next";
import { precioUsd } from "@/lib/format";
import { pct, TARIFAS } from "@/lib/tarifas";

export const metadata: Metadata = {
  title: "Vender con tu tienda",
  description:
    "Vendé en dólares con una comisión del 7 % + IVA, sin cargo fijo. Cobro anticipado al 2,5 %, venta al exterior y 30 días sin comisión.",
};

const NIVELES = [
  {
    nivel: "Tienda nueva",
    requisito: "Menos de 3 meses o de 50 ventas",
    cobro: "A los 12 días de la entrega",
    nota: "Cubre los 10 días que tiene el comprador para arrepentirse.",
  },
  {
    nivel: "Tienda verificada",
    requisito: "Verificación completa y menos del 2 % de reclamos",
    cobro: "80 % a las 72 h; el 20 % restante a los 20 días",
    nota: "El 20 % queda como reserva por si hay una devolución.",
  },
  {
    nivel: "Tienda de confianza",
    requisito: "Más de 6 meses y menos del 1 % de reclamos",
    cobro: "100 % a las 48 h de la entrega",
    nota: "Si hay devoluciones, se descuentan de tus ventas siguientes.",
  },
];

const VENTAJAS = [
  {
    icono: "💸",
    titulo: `${pct(TARIFAS.comisionTienda)} + IVA y listo`,
    texto: `Sin cargo fijo por unidad ni cuota mensual. Los primeros ${TARIFAS.diasGratisTienda} días vendés con 0 % de comisión.`,
  },
  {
    icono: "⚡",
    titulo: `Cobro anticipado al ${pct(TARIFAS.cobroAnticipado)}`,
    texto: `¿No querés esperar a que se libere el pago? Lo cobrás en el momento por un ${pct(TARIFAS.cobroAnticipado)} + IVA. El mercado cobra alrededor del ${pct(TARIFAS.cobroAnticipadoMercado)}.`,
  },
  {
    icono: "💵",
    titulo: "Cobrás en dólares",
    texto: "Tus clientes pagan en pesos o en dólares digitales, y vos cobrás en USDC o USDT, sin tener que gestionar nada.",
  },
  {
    icono: "🌎",
    titulo: "Vendé a toda Latinoamérica",
    texto: `Compradores del exterior pagan en dólar digital y vos despachás por courier, sin tope de valor. Ellos pagan un cargo del ${pct(TARIFAS.ventaInternacional)}.`,
  },
  {
    icono: "📦",
    titulo: "Traemos tu catálogo",
    texto: "Migramos gratis tus publicaciones desde Mercado Libre o Tiendanube para que empieces a vender el mismo día.",
  },
  {
    icono: "📊",
    titulo: `Plan Pro: ${precioUsd(TARIFAS.planProUsd)} por mes`,
    texto: "Opcional. Estadísticas de ventas, carga masiva de productos y atención prioritaria.",
  },
];

export default function Tiendas() {
  const ejemplo = 100;
  const comisionDs = ejemplo * TARIFAS.comisionTienda;
  const comisionMl = ejemplo * ((TARIFAS.mercadoLibreMin + TARIFAS.mercadoLibreMax) / 2);

  return (
    <div>
      <section className="border-b border-borde bg-gradient-to-b from-marca-50 to-fondo dark:from-marca-900/25">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6">
          <span className="insignia bg-moneda text-[#13201a]">Para tiendas y pymes</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
            Vendé pagando mucho menos de comisión y cobrá en dólares
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-texto-suave">
            Por cada venta de US$ {ejemplo} pagás {precioUsd(comisionDs)} + IVA de comisión, más el
            costo de cobro del medio de pago. En Mercado Libre la comisión ronda los{" "}
            {precioUsd(comisionMl)}, más cargo fijo y cuotas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/publicar" className="boton-primario px-8 py-3 text-base">
              Empezar a vender
            </Link>
            <Link href="/planes" className="boton-secundario px-8 py-3 text-base">
              Ver todos los precios
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VENTAJAS.map((v) => (
            <div key={v.titulo} className="tarjeta p-6">
              <span aria-hidden className="text-3xl">
                {v.icono}
              </span>
              <h2 className="mt-3 text-lg font-bold text-texto">{v.titulo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-texto-suave">{v.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-borde bg-superficie">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-texto">Cuándo cobrás</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-texto-suave">
            Cada venta queda protegida hasta que el comprador recibe. Cuanto mejor es tu historial,
            antes cobrás. Y en cualquier nivel podés adelantar el cobro al{" "}
            {pct(TARIFAS.cobroAnticipado)}.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {NIVELES.map((n, i) => (
              <div key={n.nivel} className="rounded-2xl border border-borde p-5">
                <span className="insignia bg-marca-100 text-marca-800 dark:bg-marca-900/50 dark:text-marca-200">
                  Nivel {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-texto">{n.nivel}</h3>
                <p className="text-xs text-texto-suave">{n.requisito}</p>
                <p className="font-display mt-4 text-lg font-bold text-marca-700 dark:text-marca-400">
                  {n.cobro}
                </p>
                <p className="mt-1 text-sm text-texto-suave">{n.nota}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mayoristas" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="tarjeta grid gap-6 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-texto">¿Vendés por mayor?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-texto-suave">
              Para ventas entre empresas, la comisión es del {pct(TARIFAS.comisionMayorista)} + IVA.
              El pago se libera contra entrega e inspección, o por hitos, según lo que acuerden.
              Te asignamos un ejecutivo de cuenta.
            </p>
          </div>
          <Link href="/publicar" className="boton-primario">
            Quiero vender por mayor
          </Link>
        </div>
      </section>
    </div>
  );
}
