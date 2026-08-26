import Link from "next/link";
import type { AnuncioPublico } from "@/lib/types";
import { haceCuanto, precioUsd } from "@/lib/format";
import { nombreCategoria } from "@/lib/categorias";

const SIN_FOTO = "/muestras/sin-foto.svg";

export function TarjetaAnuncio({ anuncio }: { anuncio: AnuncioPublico }) {
  return (
    <article className="tarjeta group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/anuncios/${anuncio.slug}`} className="block">
        <div className="relative aspect-4/3 overflow-hidden bg-superficie-2">
          {/* Los anuncios traen imágenes subidas por el usuario: <img> evita
              tener que registrar cada dominio en la configuración de imágenes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={anuncio.fotos[0] ?? SIN_FOTO}
            alt={anuncio.titulo}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          {anuncio.destacado && (
            <span className="insignia absolute left-3 top-3 bg-amber-400 text-amber-950 shadow">
              ★ Destacado
            </span>
          )}
          {anuncio.fotos.length > 1 && (
            <span className="insignia absolute bottom-3 right-3 bg-black/60 text-white">
              {anuncio.fotos.length} fotos
            </span>
          )}
        </div>

        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-texto-suave">
            {nombreCategoria(anuncio.categoria)}
          </p>
          <h3 className="mt-1 line-clamp-2 min-h-11 font-semibold leading-snug text-texto group-hover:text-marca-700">
            {anuncio.titulo}
          </h3>
          <p className="mt-2 text-xl font-extrabold text-marca-600">
            {precioUsd(anuncio.precioUsd)}
            {anuncio.aceptaOfertas && (
              <span className="ml-2 align-middle text-xs font-medium text-texto-suave">
                acepta ofertas
              </span>
            )}
          </p>
          <p className="mt-2 flex items-center gap-1 text-xs text-texto-suave">
            <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {anuncio.contacto.ciudad}, {anuncio.contacto.estado}
            <span aria-hidden>·</span>
            <span>{haceCuanto(anuncio.creadoEn)}</span>
          </p>
        </div>
      </Link>
    </article>
  );
}

export function RejillaAnuncios({ anuncios }: { anuncios: AnuncioPublico[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {anuncios.map((anuncio) => (
        <TarjetaAnuncio key={anuncio.id} anuncio={anuncio} />
      ))}
    </div>
  );
}
