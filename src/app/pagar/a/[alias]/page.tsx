import type { Metadata } from "next";
import { PagarAlias } from "@/components/billetera/Pagar";

export const metadata: Metadata = { title: "Pagar", robots: { index: false } };

export default async function PaginaPagarAlias({ params }: { params: Promise<{ alias: string }> }) {
  const { alias } = await params;
  return (
    <div className="mx-auto max-w-md px-4 py-8 sm:py-10">
      <h1 className="sr-only">Pagar a un alias</h1>
      <PagarAlias alias={decodeURIComponent(alias)} />
    </div>
  );
}
