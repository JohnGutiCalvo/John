import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckoutDemo } from "@/components/CheckoutDemo";
import { obtenerAnuncio } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Comprar con pago protegido",
  robots: { index: false },
};

type Params = Promise<{ slug: string }>;

export default async function Comprar({ params }: { params: Params }) {
  const { slug } = await params;
  const anuncio = await obtenerAnuncio(slug);
  if (!anuncio) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav aria-label="Ruta" className="mb-5 text-sm text-texto-suave">
        <Link href={`/anuncios/${anuncio.slug}`} className="hover:text-marca-600">
          ← Volver al anuncio
        </Link>
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight text-texto">Comprar con pago protegido</h1>
      <p className="mt-2 max-w-2xl text-texto-suave">
        Tu plata queda guardada hasta que confirmás que recibiste. Si no llega, te la devolvemos.
      </p>
      <div className="mt-8">
        <CheckoutDemo anuncio={anuncio} />
      </div>
    </div>
  );
}
