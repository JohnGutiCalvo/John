import type { Metadata } from "next";
import { IconoWhatsApp } from "@/components/BotonWhatsApp";
import { FormularioCita } from "@/components/FormularioCita";
import { MapaConsultorio } from "@/components/MapaConsultorio";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { Contenedor, TituloSeccion } from "@/components/ui";
import { clinica } from "@/lib/clinica";

export const metadata: Metadata = {
  title: "Pedí tu turno",
  description: "Pedí tu turno con la Dra. Manuela A. Caro, ortodoncista en CABA, por WhatsApp o teléfono.",
  alternates: { canonical: "/contacto/" },
};

export default function Contacto() {
  const tel = clinica.telefono.replace(/\s/g, "");
  const canales = [
    { titulo: "Llamanos", valor: clinica.telefono, href: `tel:${tel}` },
    { titulo: "WhatsApp", valor: "Escribinos", href: enlaceWhatsApp() },
    ...(clinica.email ? [{ titulo: "Email", valor: clinica.email, href: `mailto:${clinica.email}` }] : []),
    ...(clinica.instagram
      ? [{ titulo: "Instagram", valor: `@${clinica.instagram}`, href: `https://www.instagram.com/${clinica.instagram}/` }]
      : []),
  ];

  return (
    <>
      <section className="bg-fondo-alt py-16 md:py-20">
        <Contenedor>
          <TituloSeccion
            etiqueta="Contacto"
            titulo="Estamos aquí para ayudarte"
            texto="Pedí un turno, resolvé tus dudas o vení a visitarnos. Te respondemos lo antes posible."
          />
          <div className={`mt-10 grid gap-4 ${canales.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {canales.map((c) => (
              <a
                key={c.titulo}
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="rounded-sm border border-borde bg-superficie p-6 transition-colors hover:border-primario"
              >
                <p className="text-[0.62rem] uppercase tracking-[0.3em] text-acento">{c.titulo}</p>
                <p className="mt-2 font-serif text-2xl text-texto">{c.valor}</p>
              </a>
            ))}
          </div>
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 bg-[#25D366] px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90"
          >
            <IconoWhatsApp className="h-5 w-5" />
            Pedir turno por WhatsApp
          </a>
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
            <p className="mt-2 text-texto-suave">Consultorio en la {clinica.direccion}.</p>
            <p className="mt-2 text-sm text-texto-suave">
              Por privacidad, te enviamos la dirección exacta por WhatsApp al confirmar tu turno.
            </p>
            {clinica.mapa && (
              <div className="mt-5">
                <MapaConsultorio direccion={clinica.mapa} />
              </div>
            )}
          </div>
          {clinica.horarioConfirmado && (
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
          )}
        </aside>
      </Contenedor>
    </>
  );
}
