import type { Metadata } from "next";
import { MisAnunciosPanel } from "@/components/MisAnunciosPanel";

export const metadata: Metadata = { title: "Mis anuncios" };

export default function MisAnuncios() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-texto">Mis anuncios</h1>
      <p className="mt-2 max-w-xl text-sm text-texto-suave">
        Como publicar no requiere cuenta, tus anuncios quedan asociados a este navegador.
        Si limpias los datos del sitio perderás el acceso a administrarlos.
      </p>

      <div className="mt-8">
        <MisAnunciosPanel />
      </div>
    </div>
  );
}
