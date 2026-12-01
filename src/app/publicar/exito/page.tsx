import Link from "next/link";
import type { Metadata } from "next";
import { obtenerAnuncio } from "@/lib/db";
import { precioUsd } from "@/lib/format";
import { getPlan } from "@/lib/planes";
import { fechaCorta } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "¡Anuncio publicado!" };

type Params = Promise<{ anuncio?: string }>;

export default async function Exito({ searchParams }: { searchParams: Params }) {
  const { anuncio: slug } = await searchParams;
  const anuncio = slug ? await obtenerAnuncio(slug) : null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <span aria-hidden className="text-6xl">
        🎉
      </span>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-texto">
        ¡Tu anuncio ya está publicado!
      </h1>
      <p className="mx-auto mt-3 max-w-md text-texto-suave">
        Ya aparece en las búsquedas. Cuando alguien lo compre, la plata queda protegida
        hasta que lo reciba y después la cobrás en dólares.
      </p>

      {anuncio && (
        <div className="tarjeta mt-10 flex items-center gap-4 p-4 text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={anuncio.fotos[0] ?? "/muestras/sin-foto.svg"}
            alt=""
            className="h-20 w-20 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold text-texto">{anuncio.titulo}</p>
            <p className="text-marca-600 font-bold">{precioUsd(anuncio.precioUsd)}</p>
            <p className="mt-0.5 text-xs text-texto-suave">
              Plan {getPlan(anuncio.plan).nombre} · visible hasta el {fechaCorta(anuncio.expiraEn)}
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        {anuncio && (
          <Link href={`/anuncios/${anuncio.slug}`} className="boton-primario">
            Ver mi anuncio
          </Link>
        )}
        <Link href="/mis-anuncios" className="boton-secundario">
          Administrar mis anuncios
        </Link>
        <Link href="/publicar" className="boton-fantasma">
          Publicar otro
        </Link>
      </div>

      <div className="tarjeta mt-12 p-6 text-left">
        <h2 className="font-semibold text-texto">Para vender más rápido</h2>
        <ul className="mt-3 space-y-2 text-sm text-texto-suave">
          <li>· Respondé las consultas el mismo día: la mayoría compra a quien contesta primero.</li>
          <li>· Si en una semana no tenés consultas, revisá el precio antes que la descripción.</li>
          <li>· Despachá siempre con seguimiento: sin seguimiento la venta no queda protegida.</li>
        </ul>
      </div>
    </div>
  );
}
