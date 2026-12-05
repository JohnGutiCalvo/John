import type { Metadata } from "next";
import Link from "next/link";
import { Escaner } from "@/components/billetera/Escaner";

export const metadata: Metadata = { title: "Pagar con QR" };

export default function PaginaEscanear() {
  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:py-10">
      <Link href="/billetera" className="text-sm font-semibold text-texto-suave hover:text-texto">
        ← Mi billetera
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-texto">Pagar con QR</h1>
      <p className="mt-1 mb-6 text-sm text-texto-suave">Apuntá la cámara al código de quien te cobra.</p>
      <Escaner />
    </div>
  );
}
