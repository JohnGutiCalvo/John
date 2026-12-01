import Link from "next/link";
import { Suspense } from "react";
import { BuscadorGlobal } from "@/components/BuscadorGlobal";
import { RejillaAnuncios } from "@/components/TarjetaAnuncio";
import { CATEGORIAS } from "@/lib/categorias";
import { anunciosDestacados, anunciosRecientes, conteoPorCategoria } from "@/lib/db";
import { precioUsd } from "@/lib/format";
import { pct, TARIFAS } from "@/lib/tarifas";

export const dynamic = "force-dynamic";

const PASOS = [
  {
    titulo: "Pagás en DolarShop",
    texto: "En pesos, con tu billetera o en dólares digitales. La plata queda guardada, no va al vendedor.",
    icono: "🔒",
  },
  {
    titulo: "Te llega lo que compraste",
    texto: "El vendedor despacha con seguimiento. Si no llega o no es lo que se describió, te devolvemos la plata.",
    icono: "📦",
  },
  {
    titulo: "El vendedor cobra en dólares",
    texto: "Cuando confirmás que recibiste, liberamos el pago en dólar digital. Sin fronteras.",
    icono: "💵",
  },
];

const CAPAS = [
  {
    titulo: "Particulares",
    precio: "Vendés gratis",
    texto: `El comprador paga el pago protegido: ${pct(TARIFAS.pagoProtegido)} + ${precioUsd(TARIFAS.pagoProtegidoFijoUsd)}.`,
    href: "/publicar",
    cta: "Publicar gratis",
  },
  {
    titulo: "Tiendas",
    precio: `${pct(TARIFAS.comisionTienda)} + IVA`,
    texto: `Sin cargo fijo. ${TARIFAS.diasGratisTienda} días al 0 % y cobro anticipado al ${pct(TARIFAS.cobroAnticipado)}.`,
    href: "/tiendas",
    cta: "Sumar mi tienda",
  },
  {
    titulo: "Mayoristas",
    precio: `${pct(TARIFAS.comisionMayorista)} + IVA`,
    texto: "Ventas entre empresas, con pago contra entrega o por hitos.",
    href: "/tiendas#mayoristas",
    cta: "Hablar con ventas",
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
            <span className="insignia bg-moneda text-[#13201a]">
              {total} {total === 1 ? "anuncio activo" : "anuncios activos"} · pago protegido
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-texto sm:text-5xl">
              La moneda de la tienda es <span className="text-marca-600 dark:text-marca-400">el dólar</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-texto-suave">
              Comprá y vendé de todo con la plata protegida hasta que recibís. Publicá gratis y
              cobrá en dólares digitales, desde donde estés.
            </p>

            <div className="mx-auto mt-8 max-w-3xl">
              <Suspense fallback={<div className="h-13" />}>
                <BuscadorGlobal grande />
              </Suspense>
            </div>

            <p className="mt-4 text-sm text-texto-suave">
              Lo más buscado:{" "}
              {["iphone", "zapatillas", "play 5", "bicicleta"].map((termino, i) => (
                <span key={termino}>
                  {i > 0 && ", "}
                  <Link
                    href={`/anuncios?q=${encodeURIComponent(termino)}`}
                    className="font-medium text-marca-700 hover:underline dark:text-marca-300"
                  >
                    {termino}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-borde bg-superficie">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-texto">
            Tu plata, en dólares y protegida
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {PASOS.map((paso, i) => (
              <div key={paso.titulo} className="text-center">
                <div
                  aria-hidden
                  className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-marca-50 text-2xl dark:bg-marca-900/40"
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
          <div className="mt-8 text-center">
            <Link href="/seguridad" className="text-sm font-semibold text-marca-700 hover:underline dark:text-marca-300">
              Cómo funciona el pago protegido →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-texto">Explorá por categoría</h2>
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
              <h2 className="text-2xl font-bold tracking-tight text-texto">Destacados</h2>
              <p className="mt-1 text-sm text-texto-suave">Anuncios con más visibilidad esta semana.</p>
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
        <h2 className="text-2xl font-bold tracking-tight text-texto">Recién publicados</h2>
        <div className="mt-6">
          <RejillaAnuncios anuncios={recientes} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/anuncios" className="boton-secundario">
            Ver más anuncios
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-texto">Tres formas de vender</h2>
          <p className="mt-2 text-sm text-texto-suave">
            Publicar siempre es gratis. Se paga solo cuando hay una venta.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3">
          {CAPAS.map((capa, i) => (
            <div key={capa.titulo} className={`tarjeta flex flex-col p-6 ${i === 0 ? "ring-2 ring-marca-500" : ""}`}>
              <h3 className="font-bold text-texto">{capa.titulo}</h3>
              <p className="font-display mt-3 text-3xl font-extrabold text-marca-700 dark:text-marca-400">
                {capa.precio}
              </p>
              <p className="mt-2 flex-1 text-sm text-texto-suave">{capa.texto}</p>
              <Link href={capa.href} className={`mt-5 ${i === 0 ? "boton-primario" : "boton-secundario"}`}>
                {capa.cta}
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/planes" className="text-sm font-semibold text-marca-700 hover:underline dark:text-marca-300">
            Ver precios y comparación con Mercado Libre →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="grid gap-6 rounded-3xl bg-marca-700 p-8 text-white sm:p-10 md:grid-cols-[1fr_auto] md:items-center dark:bg-marca-800">
          <div>
            <p className="text-sm font-semibold text-moneda">Para tiendas</p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Vendé a toda Latinoamérica y cobrá en dólares</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85">
              Compradores del exterior pagan en dólar digital y vos despachás por courier, sin tope
              de valor. ¿No querés esperar a cobrar? Adelantalo al {pct(TARIFAS.cobroAnticipado)}.
            </p>
          </div>
          <Link href="/tiendas" className="boton bg-moneda text-[#13201a] hover:brightness-95">
            Conocé cómo funciona
          </Link>
        </div>
      </section>
    </>
  );
}
