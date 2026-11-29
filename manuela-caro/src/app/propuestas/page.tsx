import type { Metadata } from "next";
import { ImagenClinica } from "@/components/ImagenClinica";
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
        texto="Pulsá «Aplicar» en cualquier paleta y navega por la web para verla entera con esos colores. También podés cambiarla con el botón «Probar colores» de abajo a la izquierda."
      />

      <TarjetasPaleta />

      <section className="mt-20" id="imagen-clinica">
        <h2 className="text-3xl font-normal text-texto">Imagen de «Un consultorio con nombre propio»</h2>
        <p className="mt-2 max-w-2xl text-texto-suave">
          Cuatro opciones para la sección de presentación de la portada. Todas llevan el sello
          «Proveedora certificada Invisalign®».
        </p>
        <div className="mt-12 grid gap-x-24 gap-y-24 px-6 sm:grid-cols-2 sm:px-12">
          {(
            [
              ["doctora", "A · Foto de la doctora en arco", "Recomendada: cercana y personal, distinta del círculo de la portada."],
              ["combinada", "B · Consultorio + doctora", "Foto del consultorio grande y la doctora en pequeño. Necesita foto del consultorio."],
              ["logo", "C · Logo", "Composición de marca con el monograma. Elegante, sin foto."],
              ["clinica", "D · Solo el consultorio", "Foto del consultorio o la recepción. Necesita foto del consultorio."],
            ] as const
          ).map(([v, t, d]) => (
            <div key={v}>
              <ImagenClinica variante={v} />
              <h3 className="mt-12 text-2xl text-texto">{t}</h3>
              <p className="mt-1 text-sm text-texto-suave">{d}</p>
            </div>
          ))}
        </div>
      </section>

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
