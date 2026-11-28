import type { Metadata } from "next";
import { FormularioCita } from "@/components/FormularioCita";
import { Contenedor, Pendiente, TituloSeccion } from "@/components/ui";
import { clinica } from "@/lib/clinica";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Pedí tu turno con la Dra. Manuela A. Caro. Teléfono, WhatsApp, dirección y horario.",
};

export default function Contacto() {
  const tel = clinica.telefono.replace(/\s/g, "");
  const canales = [
    { titulo: "Llamanos", valor: clinica.telefono, href: `tel:${tel}` },
    { titulo: "WhatsApp", valor: "Escribinos", href: `https://wa.me/${clinica.whatsapp}` },
    { titulo: "Email", valor: clinica.email, href: `mailto:${clinica.email}` },
  ];

  return (
    <>
      <section className="bg-fondo-alt py-16 md:py-20">
        <Contenedor>
          <TituloSeccion
            etiqueta="Contacto"
            titulo="Estamos aquí para ayudarte"
            texto="Pedí un turno, resuelve tus dudas o ven a visitarnos. Te respondemos lo antes posible."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {canales.map((c) => (
              <a
                key={c.titulo}
                href={c.href}
                className="rounded-sm border border-borde bg-superficie p-6 transition-colors hover:border-primario"
              >
                <p className="text-[0.62rem] uppercase tracking-[0.3em] text-acento">{c.titulo}</p>
                <p className="mt-2 font-serif text-2xl text-texto">{c.valor}</p>
              </a>
            ))}
          </div>
        </Contenedor>
      </section>

      <Contenedor className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr]">
        <section id="cita" className="scroll-mt-28">
          <h2 className="text-4xl font-normal text-texto">Pedí tu turno</h2>
          <p className="mt-2 mb-8 text-texto-suave">
            Completá el formulario y te contactaremos para confirmar día y hora.
          </p>
          <FormularioCita />
        </section>

        <aside className="space-y-6">
          <div className="rounded-sm border border-borde bg-superficie p-7">
            <h3 className="text-2xl font-normal text-texto">Dónde estamos</h3>
            <p className="mt-2 text-texto-suave">{clinica.direccion}</p>
            <div className="mt-5 flex aspect-[4/3] items-center justify-center rounded-sm bg-fondo-alt text-sm text-texto-suave">
              <span className="flex items-center gap-2">
                <Pendiente>Pendiente</Pendiente> Mapa de Google
              </span>
            </div>
          </div>
          <div className="rounded-sm border border-borde bg-superficie p-7">
            <h3 className="text-2xl font-normal text-texto">Horario</h3>
            <dl className="mt-4 divide-y divide-borde text-sm">
              {clinica.horario.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 py-3">
                  <dt className="font-medium text-texto">{h.dias}</dt>
                  <dd className="text-right text-texto-suave">{h.horas}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </Contenedor>
    </>
  );
}
