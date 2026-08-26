import Link from "next/link";
import type { Metadata } from "next";
import { PLANES, maxFotos } from "@/lib/planes";
import { precioUsd } from "@/lib/format";

export const metadata: Metadata = {
  title: "Planes y precios",
  description: "Publicar es gratis. Compara los planes Destacado y Premium de DólarTienda.",
};

const PREGUNTAS = [
  {
    pregunta: "¿Publicar cuesta algo?",
    respuesta:
      "No. El plan Gratis te deja publicar sin pagar nada y sin límite de anuncios al mes. Los planes pagos solo compran posición en los resultados.",
  },
  {
    pregunta: "¿Cobran comisión por lo que venda?",
    respuesta:
      "Nunca. El trato lo cierras directo con el comprador y el dinero no pasa por nosotros.",
  },
  {
    pregunta: "¿Qué pasa cuando vence mi anuncio?",
    respuesta:
      "Deja de aparecer en las búsquedas, pero puedes volver a publicarlo desde “Mis anuncios” en un par de clics.",
  },
  {
    pregunta: "¿Puedo mejorar el plan después de publicar?",
    respuesta:
      "Sí. Desde el detalle de tu anuncio puedes pasar a Destacado o Premium y solo pagas la diferencia.",
  },
];

export default function Planes() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
          Planes de publicación
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-texto-suave">
          Publicar siempre es gratis. Si tienes prisa por vender, un plan pago pone tu
          anuncio delante del resto.
        </p>
      </header>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PLANES.map((plan) => (
          <div
            key={plan.id}
            className={`tarjeta flex flex-col p-6 ${plan.recomendado ? "ring-2 ring-marca-500" : ""}`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-texto">{plan.nombre}</h2>
              {plan.recomendado && (
                <span className="insignia bg-marca-600 text-white">Más elegido</span>
              )}
            </div>

            <p className="mt-4 text-4xl font-extrabold text-texto">
              {plan.precioUsd === 0 ? "Gratis" : precioUsd(plan.precioUsd)}
            </p>
            <p className="mt-1 text-sm text-texto-suave">
              por anuncio · {plan.dias} días · hasta {maxFotos(plan.id)} fotos
            </p>
            <p className="mt-4 text-sm text-texto-suave">{plan.resumen}</p>

            <ul className="mt-5 flex-1 space-y-2 text-sm text-texto-suave">
              {plan.beneficios.map((beneficio) => (
                <li key={beneficio} className="flex gap-2">
                  <span aria-hidden className="text-marca-600">
                    ✓
                  </span>
                  {beneficio}
                </li>
              ))}
            </ul>

            <Link
              href="/publicar"
              className={`mt-6 ${plan.recomendado ? "boton-primario" : "boton-secundario"}`}
            >
              {plan.precioUsd === 0 ? "Publicar gratis" : `Elegir ${plan.nombre}`}
            </Link>
          </div>
        ))}
      </div>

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
