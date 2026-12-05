import type { Metadata } from "next";
import { PagarCobro } from "@/components/billetera/Pagar";

export const metadata: Metadata = { title: "Pagar", robots: { index: false } };

export default async function PaginaPagarCobro({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:py-10">
      <h1 className="sr-only">Confirmar pago</h1>
      <PagarCobro id={id} />
    </div>
  );
}
