import Link from "next/link";
import type { Metadata } from "next";
import { PLANES, maxFotos } from "@/lib/planes";
import { precioUsd } from "@/lib/format";
import { pct, TARIFAS } from "@/lib/tarifas";

export const metadata: Metadata = {
  title: "Precios y comisiones",
  description:
    "Publicar es gratis. Particulares venden sin comisión, tiendas pagan el 7 % y mayoristas el 2,5 %. Pago protegido y cobro en dólares.",
};

const CAPAS = [
  {
    titulo: "Particulares",
    bajada: "Vendés lo que ya no usás",
    vendedor: "0 %",
    vendedorNota: "Publicar y vender es gratis",
    comprador: `${pct(TARIFAS.pagoProtegido)} + ${precioUsd(TARIFAS.pagoProtegidoFijoUsd)}`,
    compradorNota: "Pago protegido, IVA incluido",
    puntos: [
      "La plata queda guardada hasta que el comprador recibe",
      "Cobrás en dólares digitales o en pesos",
      "Liberación a las 72 h de la entrega si no hay reclamo",
    ],
    cta: { href: "/publicar", texto: "Publicar gratis" },
    destacado: true,
  },
  {
    titulo: "Tiendas",
    bajada: "Vendés todos los días",
    vendedor: `${pct(TARIFAS.comisionTienda)} + IVA`,
    vendedorNota: `Los primeros ${TARIFAS.diasGratisTienda} días, 0 %`,
    comprador: "Sin cargo",
    compradorNota: "El comprador paga solo el precio",
    puntos: [
      "Sin cargo fijo por unidad ni cuota mensual",
      `Cobro anticipado al ${pct(TARIFAS.cobroAnticipado)} si no querés esperar`,
      `Plan Pro opcional: ${precioUsd(TARIFAS.planProUsd)} por mes`,
    ],
    cta: { href: "/tiendas", texto: "Sumar mi tienda" },
    destacado: false,
  },
  {
    titulo: "Mayoristas",
    bajada: "Vendés por volumen a otras empresas",
    vendedor: `${pct(TARIFAS.comisionMayorista)} + IVA`,
    vendedorNota: "Por operación",
    comprador: "Sin cargo",
    compradorNota: "Pago por hitos o contra entrega",
    puntos: [
      "Liberación según contrato, con inspección",
      "Cobro en dólares digitales sin fronteras",
      "Ejecutivo de cuenta dedicado",
    ],
    cta: { href: "/tiendas#mayoristas", texto: "Hablar con ventas" },
    destacado: false,
  },
];

const COMPARACION = [
  {
    concepto: "Comisión para la tienda",
    dolarshop: `${pct(TARIFAS.comisionTienda)} + IVA, sin cargo fijo`,
    otro: `Entre ${pct(TARIFAS.mercadoLibreMin)} y ${pct(TARIFAS.mercadoLibreMax)}, más cargo fijo y cuotas`,
  },
  { concepto: "Vender como particular", dolarshop: "Gratis", otro: "Pagás la misma comisión que una tienda" },
  { concepto: "Cobrar en dólares", dolarshop: "Sí, en dólares digitales (USDC o USDT)", otro: "Solo en pesos" },
  { concepto: "Vender al exterior", dolarshop: `Sí, con un cargo del ${pct(TARIFAS.ventaInternacional)} que paga el comprador`, otro: "No" },
  {
    concepto: "Cobro anticipado",
    dolarshop: pct(TARIFAS.cobroAnticipado),
    otro: `Alrededor del ${pct(TARIFAS.cobroAnticipadoMercado)} en el mercado`,
  },
];

const PREGUNTAS = [
  {
    pregunta: "¿Publicar cuesta algo?",
    respuesta:
      "No. Publicar es gratis para todos. Solo se cobra cuando hay una venta: al comprador en compras a particulares, y a la tienda en ventas de tiendas.",
  },
  {
    pregunta: "¿Qué es el pago protegido?",
    respuesta:
      "Pagás en DolarShop y la plata queda guardada hasta que confirmás que recibiste. Si no llega o no es lo que se describió, te la devolvemos. El vendedor cobra después.",
  },
  {
    pregunta: "¿Cuándo cobra el vendedor?",
    respuesta:
      "Un particular cobra a las 72 horas de la entrega si no hubo reclamo. Una tienda nueva cobra a los 12 días, porque el comprador tiene 10 días para arrepentirse; las tiendas verificadas cobran antes. Y cualquier tienda puede adelantar el cobro.",
  },
  {
    pregunta: "¿Puedo pagar en pesos?",
    respuesta:
      "Sí. Podés pagar en pesos con transferencia, QR, tarjeta o tu billetera virtual, y lo convertimos a dólar digital al momento. También podés pagar directo en USDC o USDT.",
  },
  {
    pregunta: "¿Qué son los destacados?",
    respuesta:
      "Son opcionales: ponen tu anuncio más arriba en las búsquedas y en la portada. No cambian lo que pagás por vender.",
  },
];

export default function Precios() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
          Publicar es gratis. Pagás solo cuando vendés.
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-texto-suave">
          Tres formas de vender, una sola moneda: el dólar. Sin cuota mensual y con la plata
          protegida hasta que el comprador recibe.
        </p>
      </header>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {CAPAS.map((capa) => (
          <div
            key={capa.titulo}
            className={`tarjeta flex flex-col p-6 ${capa.destacado ? "ring-2 ring-marca-500" : ""}`}
          >
            <h2 className="text-xl font-bold text-texto">{capa.titulo}</h2>
            <p className="text-sm text-texto-suave">{capa.bajada}</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-superficie-2 p-3">
                <p className="text-xs uppercase tracking-wide text-texto-suave">Vendedor paga</p>
                <p className="font-display mt-1 text-xl font-extrabold text-marca-700 dark:text-marca-400">
                  {capa.vendedor}
                </p>
                <p className="text-xs text-texto-suave">{capa.vendedorNota}</p>
              </div>
              <div className="rounded-2xl bg-superficie-2 p-3">
                <p className="text-xs uppercase tracking-wide text-texto-suave">Comprador paga</p>
                <p className="font-display mt-1 text-xl font-extrabold text-texto">{capa.comprador}</p>
                <p className="text-xs text-texto-suave">{capa.compradorNota}</p>
              </div>
            </div>

            <ul className="mt-5 flex-1 space-y-2 text-sm text-texto-suave">
              {capa.puntos.map((punto) => (
                <li key={punto} className="flex gap-2">
                  <span aria-hidden className="text-marca-600">
                    ✓
                  </span>
                  {punto}
                </li>
              ))}
            </ul>

            <Link
              href={capa.cta.href}
              className={`mt-6 ${capa.destacado ? "boton-primario" : "boton-secundario"}`}
            >
              {capa.cta.texto}
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-texto-suave">
        A todo pago en pesos se le aplica la cotización del momento para convertirlo a dólar
        digital. Las comisiones a tiendas y mayoristas se facturan más IVA.
      </p>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-texto">DolarShop frente a Mercado Libre</h2>
        <div className="tarjeta mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-borde">
                <th className="p-4 font-semibold text-texto-suave"> </th>
                <th className="p-4 font-semibold text-marca-700 dark:text-marca-400">DolarShop</th>
                <th className="p-4 font-semibold text-texto-suave">Mercado Libre</th>
              </tr>
            </thead>
            <tbody>
              {COMPARACION.map((fila) => (
                <tr key={fila.concepto} className="border-b border-borde last:border-0">
                  <th scope="row" className="p-4 font-medium text-texto">
                    {fila.concepto}
                  </th>
                  <td className="p-4 text-texto">{fila.dolarshop}</td>
                  <td className="p-4 text-texto-suave">{fila.otro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-texto-suave">
          Comisiones de Mercado Libre Argentina según categoría y tipo de publicación, en 2026.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-texto">Destacá tu anuncio (opcional)</h2>
        <p className="mt-2 text-sm text-texto-suave">
          Los destacados solo compran visibilidad. No cambian lo que pagás por vender.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PLANES.map((plan) => (
            <div key={plan.id} className="tarjeta flex flex-col p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-texto">{plan.nombre}</h3>
                {plan.recomendado && (
                  <span className="insignia bg-moneda text-[#13201a]">Más elegido</span>
                )}
              </div>
              <p className="font-display mt-3 text-3xl font-extrabold text-texto">
                {plan.precioUsd === 0 ? "Gratis" : precioUsd(plan.precioUsd)}
              </p>
              <p className="mt-1 text-sm text-texto-suave">
                por anuncio · {plan.dias} días · hasta {maxFotos(plan.id)} fotos
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-texto-suave">
                {plan.beneficios.map((beneficio) => (
                  <li key={beneficio} className="flex gap-2">
                    <span aria-hidden className="text-marca-600">
                      ✓
                    </span>
                    {beneficio}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-texto">Preguntas frecuentes</h2>
        <dl className="mt-6 space-y-4">
          {PREGUNTAS.map((item) => (
            <div key={item.pregunta} className="tarjeta p-5">
              <dt className="font-semibold text-texto">{item.pregunta}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-texto-suave">{item.respuesta}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
