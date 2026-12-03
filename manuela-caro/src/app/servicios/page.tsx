import type { Metadata } from "next";
import Link from "next/link";
import { IconoServicio } from "@/components/IconoServicio";
import { Boton, Contenedor, TituloSeccion } from "@/components/ui";
import { categorias, servicios } from "@/lib/servicios";
import { enlaceWhatsApp, mensajeServicio } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Tratamientos de ortodoncia y odontología",
  description:
    "Ortodoncia con brackets, ortodoncia invisible Invisalign®, ortodoncia infantil y ortopedia funcional, placas para bruxismo, limpieza, blanqueamiento y carillas en CABA.",
  alternates: { canonical: "/servicios/" },
};

const ancla = (c: string) =>
  c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-");

export default function Servicios() {
  return (
    <>
      <section className="bg-fondo-alt py-16 md:py-20">
        <Contenedor>
          <TituloSeccion
            etiqueta="Servicios"
            titulo="Nuestros tratamientos"
            texto="Cuidamos tu boca de forma integral. Elegí un tratamiento para conocer en qué consiste, cuánto dura y qué resultados podés esperar."
          />
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categorías">
            {categorias.map((c) => (
              <a
                key={c.nombre}
                href={`#${ancla(c.nombre)}`}
                className="rounded-none border border-borde bg-superficie px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-texto hover:border-primario"
              >
                {c.nombre}
              </a>
            ))}
          </nav>
        </Contenedor>
      </section>

      <Contenedor className="space-y-20 py-16">
        {categorias.map((c) => {
          const lista = servicios.filter((s) => s.categoria === c.nombre);
          return (
            <section key={c.nombre} id={ancla(c.nombre)} className="scroll-mt-28">
              <div className="flex flex-col gap-2 border-b border-borde pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-3xl font-normal text-texto sm:text-4xl">{c.nombre}</h2>
                <p className="text-texto-suave">{c.descripcion}</p>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {lista.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/servicios/${s.slug}`}
                    className="group flex gap-4 rounded-sm border border-borde bg-superficie p-6 transition-all hover:border-primario hover:shadow-[0_20px_40px_-24px_rgba(60,30,40,.35)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primario-suave text-primario">
                      <IconoServicio icono={s.icono} />
                    </span>
                    <span>
                      <span className="block font-serif text-2xl font-normal leading-tight text-texto">
                        {s.nombre}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-texto-suave">
                        {s.resumen}
                      </span>
                      <span className="mt-4 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.25em] text-primario-oscuro">
                        <span className="h-px w-5 bg-acento transition-all group-hover:w-9" />
                        Ver tratamiento
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <div className="rounded-sm bg-primario-suave p-10 text-center">
          <h2 className="text-3xl font-normal text-texto">¿No sabés qué tratamiento necesitás?</h2>
          <p className="mx-auto mt-3 max-w-lg text-texto-suave">
            En la primera consulta valoramos tu caso y te recomendamos la opción más adecuada.
          </p>
          <div className="mt-6">
            <Boton href={enlaceWhatsApp()}>Pedir turno de valoración</Boton>
          </div>
        </div>
      </Contenedor>
    </>
  );
}
