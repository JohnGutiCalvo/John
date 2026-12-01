import type { Metadata } from "next";
import { AsistentePublicar } from "@/components/publicar/AsistentePublicar";

export const metadata: Metadata = {
  title: "Publicar un anuncio",
  description:
    "Publicá gratis en DolarShop en menos de dos minutos y cobrá en dólares, con el pago protegido.",
};

const VENTAJAS = [
  { icono: "⚡", texto: "Listo en 2 minutos" },
  { icono: "🛡️", texto: "Ventas con pago protegido" },
  { icono: "🔒", texto: "Tu número solo lo ve quien abre el anuncio" },
];

export default function Publicar() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
          Publicá tu anuncio
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-texto-suave">
          Completá los cinco pasos y tu anuncio queda visible al instante. Publicar es
          gratis.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-texto-suave">
          {VENTAJAS.map((ventaja) => (
            <li key={ventaja.texto} className="flex items-center gap-1.5">
              <span aria-hidden>{ventaja.icono}</span>
              {ventaja.texto}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-10">
        <AsistentePublicar />
      </div>
    </div>
  );
}
