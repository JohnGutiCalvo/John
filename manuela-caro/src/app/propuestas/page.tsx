import type { Metadata } from "next";
import { EmblemaMC, Logo } from "@/components/Logo";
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
        titulo="Colores y logo"
        texto="Pulsa «Aplicar» en cualquier paleta y navega por la web para verla entera con esos colores. También puedes cambiarla con el botón «Probar colores» de abajo a la izquierda."
      />

      <TarjetasPaleta />

      <section className="mt-20">
        <h2 className="text-3xl font-normal text-texto">Logo</h2>
        <p className="mt-2 max-w-2xl text-texto-suave">
          Monograma oficial «MC» con corona de laurel. En la web se pinta siempre con el
          color de la paleta elegida, así combina con cualquiera de las tres propuestas.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="flex min-h-64 items-center justify-center border border-borde bg-superficie p-8">
            <Logo />
          </div>
          <div className="flex min-h-64 items-center justify-center border border-borde bg-superficie p-10">
            <Logo variante="apilado" />
          </div>
          <div className="flex min-h-64 flex-col items-center justify-center bg-primario-oscuro p-10 text-center">
            <EmblemaMC className="h-28 w-28" color="#fff" />
            <span className="mt-5 font-serif text-3xl font-light text-white">Manuela A. Caro</span>
            <span className="mt-3 text-[0.62rem] uppercase tracking-[0.4em] text-white/70">
              Odontología · Ortodoncia
            </span>
          </div>
          <div className="flex min-h-64 flex-col items-center justify-center bg-[#0d0b0c] p-10 text-center">
            <EmblemaMC className="h-28 w-28" color="#b76871" />
            <span className="mt-5 font-serif text-3xl font-light text-[#e9c9cc]">Manuela A. Caro</span>
            <span className="mt-3 text-[0.62rem] uppercase tracking-[0.4em] text-[#b76871]">
              Odontología · Ortodoncia
            </span>
          </div>
        </div>
        <p className="mt-3 text-sm text-texto-suave">
          Versiones en claro, apilada, en negativo y sobre negro (como el original).
        </p>
      </section>
    </Contenedor>
  );
}
