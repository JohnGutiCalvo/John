import type { Metadata } from "next";
import { BotonInstalar } from "@/components/BotonInstalar";

export const metadata: Metadata = {
  title: "Descargá la app",
  description: "Instalá DolarShop en tu celular en diez segundos, sin pasar por la tienda de apps.",
};

const IPHONE = [
  "Abrí dolarshop.com.ar en Safari.",
  "Tocá el botón Compartir (el cuadrado con la flecha hacia arriba).",
  "Elegí «Agregar a inicio» y después «Agregar».",
];

const ANDROID = [
  "Abrí dolarshop.com.ar en Chrome.",
  "Tocá «Instalar» en el aviso, o el menú ⋮ y «Instalar aplicación».",
  "Listo: DolarShop aparece con tus apps.",
];

export default function PaginaApp() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/iconos/icono-512.png" alt="" className="mx-auto h-24 w-24 rounded-3xl shadow-lg" />
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
          DolarShop en tu celular
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-texto-suave">
          Se instala en diez segundos desde el navegador, ocupa menos de 1 MB y se actualiza sola.
          Sin pasar por la tienda de apps.
        </p>
        <div className="mt-6 flex justify-center">
          <BotonInstalar />
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {[
          { titulo: "iPhone", pasos: IPHONE },
          { titulo: "Android", pasos: ANDROID },
        ].map((so) => (
          <div key={so.titulo} className="tarjeta p-6">
            <h2 className="text-lg font-bold text-texto">{so.titulo}</h2>
            <ol className="mt-4 space-y-3">
              {so.pasos.map((paso, i) => (
                <li key={paso} className="flex gap-3 text-sm text-texto-suave">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-marca-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1">{paso}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 text-center sm:grid-cols-3">
        {[
          ["🛡️", "Pago protegido", "Comprás y seguís tu orden desde la app."],
          ["⚡", "Abre al instante", "Pantalla completa, sin barras del navegador."],
          ["📶", "Funciona con mala señal", "Lo que ya abriste se ve aunque no tengas conexión."],
        ].map(([icono, titulo, texto]) => (
          <div key={titulo} className="rounded-2xl bg-superficie-2 p-5">
            <span aria-hidden className="text-2xl">
              {icono}
            </span>
            <p className="mt-2 font-semibold text-texto">{titulo}</p>
            <p className="mt-1 text-sm text-texto-suave">{texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
