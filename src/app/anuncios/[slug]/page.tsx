import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Galeria } from "@/components/Galeria";
import { BarraCompraMovil, CajaCompra } from "@/components/CajaCompra";
import { PanelContacto } from "@/components/PanelContacto";
import { RejillaAnuncios } from "@/components/TarjetaAnuncio";
import { obtenerAnuncio, registrarVista, relacionados } from "@/lib/db";
import { nombreCategoria, nombreSubcategoria } from "@/lib/categorias";
import {
  etiquetaCondicion,
  fechaCorta,
  haceCuanto,
  precioArs,
  precioUsd,
  TASA_ARS,
} from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const anuncio = await obtenerAnuncio(slug);
  if (!anuncio) return { title: "Anuncio no encontrado" };
  return {
    title: anuncio.titulo,
    description: anuncio.descripcion.slice(0, 155),
    openGraph: { images: anuncio.fotos.slice(0, 1) },
  };
}

export default async function DetalleAnuncio({ params }: { params: Params }) {
  const { slug } = await params;
  const anuncio = await obtenerAnuncio(slug);
  if (!anuncio) notFound();

  // El contador es informativo; no debe tumbar la página si falla la escritura.
  await registrarVista(anuncio.id).catch(() => {});
  const similares = await relacionados(anuncio);

  const subcategoria = nombreSubcategoria(anuncio.categoria, anuncio.subcategoria);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <nav aria-label="Ruta" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-texto-suave">
        <Link href="/" className="hover:text-marca-600">
          Inicio
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/anuncios?categoria=${anuncio.categoria}`} className="hover:text-marca-600">
          {nombreCategoria(anuncio.categoria)}
        </Link>
        {subcategoria && (
          <>
            <span aria-hidden>/</span>
            <Link
              href={`/anuncios?categoria=${anuncio.categoria}&subcategoria=${anuncio.subcategoria}`}
              className="hover:text-marca-600"
            >
              {subcategoria}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <Galeria fotos={anuncio.fotos} titulo={anuncio.titulo} />

          <div className="tarjeta mt-6 p-6">
            <h2 className="text-lg font-bold text-texto">Descripción</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-texto-suave">
              {anuncio.descripcion}
            </p>

            <dl className="mt-6 grid gap-4 border-t border-borde pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Condición</dt>
                <dd className="mt-1 font-medium text-texto">{etiquetaCondicion(anuncio.condicion)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Categoría</dt>
                <dd className="mt-1 font-medium text-texto">
                  {nombreCategoria(anuncio.categoria)}
                  {subcategoria ? ` · ${subcategoria}` : ""}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Ubicación</dt>
                <dd className="mt-1 font-medium text-texto">
                  {anuncio.contacto.ciudad}, {anuncio.contacto.estado}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Publicado</dt>
                <dd className="mt-1 font-medium text-texto">{fechaCorta(anuncio.creadoEn)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Visitas</dt>
                <dd className="mt-1 font-medium text-texto">{anuncio.vistas}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-texto-suave">Código</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-texto">
                  {anuncio.id.slice(0, 8).toUpperCase()}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="tarjeta p-6">
            {anuncio.destacado && (
              <span className="insignia mb-3 bg-amber-400 text-amber-950">★ Destacado</span>
            )}
            <h1 className="text-xl font-bold leading-snug text-texto sm:text-2xl">
              {anuncio.titulo}
            </h1>

            <p className="font-display mt-4 text-3xl font-extrabold text-marca-600 dark:text-marca-400">
              {precioUsd(anuncio.precioUsd)}
            </p>
            <p className="mt-1 text-sm text-texto-suave">
              ≈ $ {precioArs(anuncio.precioUsd)} · referencia US$ 1 = $ {TASA_ARS.toLocaleString("es-AR")}
            </p>
            {anuncio.aceptaOfertas && (
              <span className="insignia mt-3 bg-marca-100 text-marca-800 dark:bg-marca-900/50 dark:text-marca-200">
                Acepta ofertas
              </span>
            )}

            <div className="mt-5">
              <CajaCompra anuncio={anuncio} />
            </div>

            <div className="mt-6 border-t border-borde pt-6">
              <p className="text-xs uppercase tracking-wide text-texto-suave">Vende</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 font-semibold text-texto">
                {anuncio.contacto.nombre}
                <span className="insignia bg-superficie-2 text-texto-suave">
                  {anuncio.contacto.tipo === "tienda" ? "Tienda" : "Particular"}
                </span>
              </p>
              <p className="text-sm text-texto-suave">
                Publicado {haceCuanto(anuncio.creadoEn)} · {anuncio.contacto.ciudad}
              </p>
            </div>

            <div className="mt-5">
              <PanelContacto anuncio={anuncio} />
            </div>
          </div>

          <div className="tarjeta mt-4 p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-texto">
              <span aria-hidden>🔒</span> Así te protegemos
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-texto-suave">
              <li>Pagás en DolarShop y la plata queda guardada, no la recibe el vendedor.</li>
              <li>El vendedor despacha con seguimiento; si es en mano, le das un código al recibir.</li>
              <li>Si no llega o no es lo que se describió, te devolvemos la plata.</li>
              <li>Nunca pagues por fuera ni transfieras a un CBU que te pasen por chat.</li>
            </ul>
            <Link href="/seguridad" className="mt-3 inline-block text-xs font-semibold text-marca-700 hover:underline dark:text-marca-300">
              Cómo funciona el pago protegido →
            </Link>
          </div>
        </aside>
      </div>

      {similares.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold tracking-tight text-texto">
            Otros anuncios en {nombreCategoria(anuncio.categoria)}
          </h2>
          <div className="mt-6">
            <RejillaAnuncios anuncios={similares} />
          </div>
        </section>
      )}

      <div aria-hidden className="h-20 sm:hidden" />
      <BarraCompraMovil anuncio={anuncio} />
    </div>
  );
}
