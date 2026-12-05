import type { Metadata } from "next";
import Link from "next/link";
import { Cobrar } from "@/components/billetera/Cobrar";

export const metadata: Metadata = { title: "Cobrar con QR" };

export default function PaginaCobrar() {
  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:py-10">
      <Link href="/billetera" className="text-sm font-semibold text-texto-suave hover:text-texto">
        ← Mi billetera
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-texto">Cobrar con QR</h1>
      <p className="mt-1 mb-6 text-sm text-texto-suave">Generá un código con el monto exacto.</p>
      <Cobrar />
    </div>
  );
}
