import Link from "next/link";
import { Suspense } from "react";
import { BuscadorGlobal } from "@/components/BuscadorGlobal";
import { RejillaAnuncios } from "@/components/TarjetaAnuncio";
import { CATEGORIAS } from "@/lib/categorias";
import { anunciosDestacados, anunciosRecientes, conteoPorCategoria } from "@/lib/db";
import { PLANES } from "@/lib/planes";
import { precioUsd } from "@/lib/format";

export const dynamic = "force-dynamic";

const PASOS = [
  {
    titulo: "Describe lo que vendes",
    texto: "Título, precio en dólares y un par de fotos. No hace falta crear cuenta.",
    icono: "📝",
  },
  {
    titulo: "Elige cuánta gente lo ve",
    texto: "Publica gratis o destaca tu anuncio para aparecer de primero.",
    icono: "🚀",
  },
  {
    titulo: "Cierra por WhatsApp",
    texto: "Los interesados te escriben directo. Sin comisiones por venta.",
    icono: "💬",
  },
];

export default async function Inicio() {
  const [destacados, recientes, conteos] = await Promise.all([
    anunciosDestacados(8),
    anunciosRecientes(8),
    conteoPorCategoria(),
  ]);

  const total = Object.values(conteos).reduce((a, b) => a + b, 0);

  return (
    <>
      <section className="border-b border-borde bg-gradient-to-b from-marca-50 to-fondo dark:from-marca-900/25">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="insignia bg-marca-100 text-marca-800 dark:bg-marca-900/50 dark:text-marca-200">
              {total} {total === 1 ? "anuncio activo" : "anuncios activos"} en todo el país
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
              Compra y vende <span className="text-marca-600">en dólares</span>, cerca de ti
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-texto-suave">
              Publica tu anuncio en menos de dos minutos, sin registro y sin comisiones.
              Los compradores te escriben directo por WhatsApp.
            </p>

            <div className="mx-auto mt-8 max-w-3xl">
              <Suspense fallback={<div className="h-13" />}>
                <BuscadorGlobal grande />
              </Suspense>
            </div>

            <p className="mt-4 text-sm text-texto-suave">
              Búsquedas populares:{" "}
              {["iphone", "toyota", "apartamento", "nevera"].map((termino, i) => (
                <span key={termino}>
                  {i > 0 && ", "}
                  <Link href={`/anuncios?q=${termino}`} className="font-medium text-marca-700 hover:underline">
                    {termino}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-texto">Explora por categoría</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIAS.map((categoria) => (
            <Link
              key={categoria.slug}
              href={`/anuncios?categoria=${categoria.slug}`}
              className="tarjeta flex flex-col items-center gap-2 p-5 text-center transition hover:-translate-y-0.5 hover:border-marca-300 hover:shadow-md"
            >
              <span aria-hidden className="text-3xl">
                {categoria.icono}
              </span>
              <span className="text-sm font-semibold text-texto">{categoria.nombre}</span>
              <span className="text-xs text-texto-suave">
                {conteos[categoria.slug] ?? 0}{" "}
                {(conteos[categoria.slug] ?? 0) === 1 ? "anuncio" : "anuncios"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-texto">Anuncios destacados</h2>
              <p className="mt-1 text-sm text-texto-suave">
                Publicaciones con plan Destacado o Premium.
              </p>
            </div>
            <Link href="/anuncios" className="boton-secundario shrink-0">
              Ver todos
            </Link>
          </div>
          <div className="mt-6">
            <RejillaAnuncios anuncios={destacados} />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-texto">Publicados recientemente</h2>
        <div className="mt-6">
          <RejillaAnuncios anuncios={recientes} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/anuncios" className="boton-secundario">
            Ver más anuncios
          </Link>
        </div>
      </section>

      <section className="border-y border-borde bg-superficie">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-texto">
            Vender aquí toma tres pasos
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {PASOS.map((paso, i) => (
              <div key={paso.titulo} className="text-center">
                <div
                  aria-hidden
                  className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-marca-50 text-2xl dark:bg-marca-900/40"
                >
                  {paso.icono}
                </div>
                <h3 className="mt-4 font-semibold text-texto">
                  {i + 1}. {paso.titulo}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-texto-suave">{paso.texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/publicar" className="boton-primario px-8 py-3 text-base">
              Publicar mi anuncio
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-texto">Planes de publicación</h2>
          <p className="mt-2 text-sm text-texto-suave">
            Publicar siempre es gratis. Los planes pagos solo compran visibilidad.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
          {PLANES.map((plan) => (
            <div
              key={plan.id}
              className={`tarjeta p-6 ${plan.recomendado ? "ring-2 ring-marca-500" : ""}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-texto">{plan.nombre}</h3>
                {plan.recomendado && (
                  <span className="insignia bg-marca-100 text-marca-800 dark:bg-marca-900/50 dark:text-marca-200">
                    Recomendado
                  </span>
                )}
              </div>
              <p className="mt-3 text-3xl font-extrabold text-texto">
                {plan.precioUsd === 0 ? "Gratis" : precioUsd(plan.precioUsd)}
              </p>
              <p className="mt-1 text-xs text-texto-suave">{plan.dias} días publicado</p>
              <ul className="mt-4 space-y-2 text-sm text-texto-suave">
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
        <div className="mt-8 text-center">
          <Link href="/planes" className="text-sm font-semibold text-marca-700 hover:underline">
            Comparar planes en detalle →
          </Link>
        </div>
      </section>
    </>
  );
}
