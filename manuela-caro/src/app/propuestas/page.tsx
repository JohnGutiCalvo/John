import type { Metadata } from "next";
import { IconoDiente, Logo } from "@/components/Logo";
import { TarjetasPaleta } from "@/components/TarjetasPaleta";
import { Contenedor, TituloSeccion } from "@/components/ui";

export const metadata: Metadata = {
  title: "Propuestas de diseño",
  robots: { index: false },
};

// Página interna (no aparece en el menú) para elegir colores y logo.
export default function Propuestas() {
  return (
    <Contenedor className="py-16">
      <TituloSeccion
        etiqueta="Uso interno · Maqueta"
        titulo="Propuestas de color y logo"
        texto="Pulsa «Aplicar» en cualquier paleta y navega por la web para verla entera con esos colores. También puedes cambiarla con el botón «Probar colores» de abajo a la izquierda."
      />

      <TarjetasPaleta />

      <section className="mt-20">
        <h2 className="text-3xl font-semibold text-texto">Propuesta de logo</h2>
        <p className="mt-2 max-w-2xl text-texto-suave">
          Provisional hasta recibir el logo definitivo. Un diente de trazo fino con una
          sonrisa en el color de acento, y el nombre en una serif elegante. Se adapta
          automáticamente a la paleta elegida.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="flex min-h-56 items-center justify-center rounded-2xl border border-borde bg-superficie p-8">
            <Logo />
          </div>
          <div className="flex min-h-56 items-center justify-center rounded-2xl border border-borde bg-superficie p-8">
            <Logo variante="apilado" />
          </div>
          <div className="flex min-h-56 items-center justify-center gap-6 rounded-2xl border border-borde bg-superficie p-8">
            <Logo variante="monograma" />
            <IconoDiente className="h-20 w-20" />
          </div>
        </div>
        <div className="mt-5 flex min-h-40 items-center justify-center rounded-2xl bg-primario-oscuro p-8">
          <div className="inline-flex items-center gap-3">
            <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
              <circle cx="24" cy="24" r="23" fill="rgba(255,255,255,.12)" />
              <path
                d="M16.5 12.5c-3.6 0-6 2.9-6 6.7 0 3.3 1.3 5.4 2.2 8.2.9 2.9 1.2 8.1 3.6 8.1 2.2 0 2.4-4.6 3.4-7 .6-1.4 1.4-2 2.8-2h3c1.4 0 2.2.6 2.8 2 1 2.4 1.2 7 3.4 7 2.4 0 2.7-5.2 3.6-8.1.9-2.8 2.2-4.9 2.2-8.2 0-3.8-2.4-6.7-6-6.7-2.6 0-3.8 1.4-6 1.4s-3.4-1.4-6-1.4Z"
                fill="none"
                stroke="#fff"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="M19 19.5c1.5 1.6 3.2 2.3 5 2.3s3.5-.7 5-2.3" fill="none" stroke="var(--acento)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-semibold text-white">Manuela A. Caro</span>
              <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-white/70">
                Odontología · Ortodoncia
              </span>
            </span>
          </div>
        </div>
        <p className="mt-3 text-sm text-texto-suave">Versión en negativo, sobre fondo oscuro.</p>
      </section>
    </Contenedor>
  );
}
