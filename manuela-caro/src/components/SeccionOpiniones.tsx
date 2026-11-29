import Link from "next/link";
import { opinionesVisibles } from "@/lib/opiniones";
import { Contenedor, TituloSeccion } from "./ui";

export function SeccionOpiniones() {
  return (
    <section className="py-28">
      <Contenedor>
        <TituloSeccion etiqueta="Opiniones" titulo="La experiencia de mis pacientes" centrado />
        {opinionesVisibles.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {opinionesVisibles.slice(0, 6).map((o) => (
              <figure key={o.nombre + o.fecha} className="flex flex-col border border-borde bg-superficie p-10 text-center">
                <blockquote className="font-serif text-2xl font-light italic leading-snug text-texto">“{o.texto}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block text-[0.65rem] uppercase tracking-[0.3em] text-texto">{o.nombre}</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.25em] text-acento">{o.tratamiento}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <p className="mt-10 text-center text-sm text-texto-suave">
          ¿Sos paciente?{" "}
          <Link href="/dejar-opinion/" className="text-primario-oscuro underline underline-offset-4 hover:text-primario">
            Dejá tu opinión
          </Link>
        </p>
      </Contenedor>
    </section>
  );
}
