import type { Metadata } from "next";
import Link from "next/link";
import { PanelBilletera } from "@/components/billetera/PanelBilletera";

export const metadata: Metadata = {
  title: "Billetera",
  description: "Cobrá y pagá con QR en dólar digital.",
};

export default function PaginaBilletera() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="sr-only">Mi billetera</h1>
      <PanelBilletera />

      <section className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { t: "Cobrá con QR", x: "Generá un código con el monto y mostralo. Te avisamos al instante cuando te pagan." },
          { t: "Pagá escaneando", x: "Apuntá la cámara a un QR de DolarShop, confirmá y listo. Sin CBU ni alias largos." },
          { t: "Siempre en dólares", x: "Tu saldo está en dólar digital: no pierde valor con la inflación del peso." },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl bg-superficie-2 p-4">
            <p className="font-semibold text-texto">{c.t}</p>
            <p className="mt-1 text-xs leading-relaxed text-texto-suave">{c.x}</p>
          </div>
        ))}
      </section>

      <p className="mt-6 text-xs leading-relaxed text-texto-suave">
        <strong className="text-texto">Versión de demostración:</strong> el saldo es ficticio y no se mueve dinero
        real. La billetera queda guardada en este navegador; si borrás los datos del sitio, perdés el acceso. En
        producción, la custodia del dólar digital (USDC/USDT) la hace un PSAV registrado ante la CNV y los
        ingresos en pesos, un PSP registrado ante el BCRA.{" "}
        <Link href="/seguridad" className="underline">
          Consejos de seguridad
        </Link>
      </p>
    </div>
  );
}
