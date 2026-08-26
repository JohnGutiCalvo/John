import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Filtros, SelectorOrden } from "@/components/Filtros";
import { RejillaAnuncios } from "@/components/TarjetaAnuncio";
import { buscarAnuncios } from "@/lib/db";
import { nombreCategoria, nombreSubcategoria } from "@/lib/categorias";
import type { Condicion, FiltrosBusqueda } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<Record<string, string | string[] | undefined>>;

function primero(valor: string | string[] | undefined): string | undefined {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  return texto?.trim() ? texto.trim() : undefined;
}

function numero(valor: string | string[] | undefined): number | undefined {
  const texto = primero(valor);
  if (texto === undefined) return undefined;
  const n = Number(texto);
  return Number.isFinite(n) ? n : undefined;
}

function leerFiltros(busqueda: Record<string, string | string[] | undefined>): FiltrosBusqueda {
  const orden = primero(busqueda.orden);
  return {
    q: primero(busqueda.q),
    categoria: primero(busqueda.categoria),
    subcategoria: primero(busqueda.subcategoria),
    condicion: primero(busqueda.condicion) as Condicion | undefined,
    estadoGeo: primero(busqueda.estadoGeo),
    min: numero(busqueda.min),
    max: numero(busqueda.max),
    orden: ["recientes", "precio-asc", "precio-desc", "relevancia"].includes(orden ?? "")
      ? (orden as FiltrosBusqueda["orden"])
      : undefined,
    pagina: numero(busqueda.pagina) ?? 1,
    porPagina: 12,
  };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Params;
}): Promise<Metadata> {
  const busqueda = await searchParams;
  const q = primero(busqueda.q);
  const categoria = primero(busqueda.categoria);
  if (q) return { title: `"${q}" en clasificados` };
  if (categoria) return { title: `${nombreCategoria(categoria)} en venta` };
  return { title: "Todos los anuncios" };
}

export default async function Explorar({ searchParams }: { searchParams: Params }) {
  const busqueda = await searchParams;
  const filtros = leerFiltros(busqueda);
  const { anuncios, total, pagina, paginas } = await buscarAnuncios(filtros);

  const titulo = filtros.q
    ? `Resultados para “${filtros.q}”`
    : filtros.subcategoria && filtros.categoria
      ? (nombreSubcategoria(filtros.categoria, filtros.subcategoria) ?? "Anuncios")
      : filtros.categoria
        ? nombreCategoria(filtros.categoria)
        : "Todos los anuncios";

  function urlPagina(destino: number): string {
    const siguientes = new URLSearchParams();
    for (const [clave, valor] of Object.entries(busqueda)) {
      const texto = primero(valor);
      if (texto && clave !== "pagina") siguientes.set(clave, texto);
    }
    if (destino > 1) siguientes.set("pagina", String(destino));
    return `/anuncios${siguientes.size ? `?${siguientes}` : ""}`;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <nav aria-label="Ruta" className="mb-4 text-sm text-texto-suave">
        <Link href="/" className="hover:text-marca-600">
          Inicio
        </Link>
        <span aria-hidden className="mx-2">
          /
        </span>
        <span className="text-texto">{titulo}</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-texto sm:text-3xl">{titulo}</h1>
          <p className="mt-1 text-sm text-texto-suave">
            {total === 0
              ? "No encontramos anuncios con esos filtros"
              : `${total} ${total === 1 ? "anuncio disponible" : "anuncios disponibles"}`}
          </p>
        </div>
        <Suspense fallback={null}>
          <SelectorOrden />
        </Suspense>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <Suspense fallback={<div className="tarjeta h-96" />}>
            <Filtros />
          </Suspense>
        </aside>

        <div>
          {anuncios.length === 0 ? (
            <div className="tarjeta flex flex-col items-center gap-4 px-6 py-20 text-center">
              <span aria-hidden className="text-5xl">
                🔍
              </span>
              <h2 className="text-lg font-semibold text-texto">Sin resultados por ahora</h2>
              <p className="max-w-sm text-sm text-texto-suave">
                Prueba con menos filtros o con otras palabras. Si tienes algo parecido para
                vender, este es buen momento para publicarlo.
              </p>
              <div className="flex gap-2">
                <Link href="/anuncios" className="boton-secundario">
                  Quitar filtros
                </Link>
                <Link href="/publicar" className="boton-primario">
                  Publicar anuncio
                </Link>
              </div>
            </div>
          ) : (
            <>
              <RejillaAnuncios anuncios={anuncios} />

              {paginas > 1 && (
                <nav
                  aria-label="Paginación"
                  className="mt-10 flex items-center justify-center gap-2"
                >
                  {pagina > 1 && (
                    <Link href={urlPagina(pagina - 1)} className="boton-secundario">
                      Anterior
                    </Link>
                  )}
                  <span className="px-3 text-sm text-texto-suave">
                    Página {pagina} de {paginas}
                  </span>
                  {pagina < paginas && (
                    <Link href={urlPagina(pagina + 1)} className="boton-secundario">
                      Siguiente
                    </Link>
                  )}
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
