import Link from "next/link";
import { IconoServicio } from "@/components/IconoServicio";
import { IconoDiente } from "@/components/Logo";
import { Boton, Contenedor, Etiqueta, HuecoFoto, TituloSeccion } from "@/components/ui";
import { clinica } from "@/lib/clinica";
import { servicios } from "@/lib/servicios";

const valores = [
  {
    titulo: "Especialista en ortodoncia",
    texto: "Formación específica para tratar cada caso con el método más adecuado.",
  },
  {
    titulo: "Trato cercano",
    texto: "Te explicamos cada paso con calma, sin prisas y sin letra pequeña.",
  },
  {
    titulo: "Tecnología actual",
    texto: "Diagnóstico digital y materiales de calidad para resultados duraderos.",
  },
  {
    titulo: "Presupuesto claro",
    texto: "Plan de tratamiento por escrito y opciones de financiación.",
  },
];

const pasos = [
  { n: "01", titulo: "Primera visita", texto: "Conocemos tu caso y resolvemos tus dudas." },
  { n: "02", titulo: "Diagnóstico", texto: "Exploración, radiografías y estudio detallado." },
  { n: "03", titulo: "Plan a medida", texto: "Te proponemos el tratamiento y su presupuesto." },
  { n: "04", titulo: "Seguimiento", texto: "Te acompañamos hasta el final y después." },
];

const testimonios = [
  {
    texto:
      "Me puse ortodoncia invisible de adulta y ha sido mucho más fácil de lo que pensaba. Un trato de diez.",
    autor: "Laura M.",
  },
  {
    texto:
      "Mis hijos van encantados. Tiene una paciencia increíble y lo explica todo muy bien.",
    autor: "Carlos R.",
  },
  {
    texto:
      "Profesional, puntual y muy cercana. Por fin he perdido el miedo al dentista.",
    autor: "Ana G.",
  },
];

export default function Inicio() {
  const destacados = servicios.filter((s) => s.destacado);

  return (
    <>
      {/* Portada */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-fondo-alt to-fondo" />
        <Contenedor className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Etiqueta>Odontología · Ortodoncia</Etiqueta>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] text-texto sm:text-6xl">
              Tu sonrisa,
              <br />
              <span className="italic text-primario">en buenas manos.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-texto-suave">
              Soy la {clinica.doctora}, odontóloga especializada en ortodoncia.
              Cuidamos la salud y la estética de tu boca con un trato cercano y
              tratamientos pensados para ti.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Boton href="/contacto#cita">Pedir primera cita</Boton>
              <Boton href="/servicios" variante="secundario">
                Ver tratamientos
              </Boton>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-borde pt-6">
              {[
                ["+10", "años de experiencia"],
                ["+2.000", "sonrisas tratadas"],
                ["15", "tratamientos"],
              ].map(([n, t]) => (
                <div key={t}>
                  <dt className="font-serif text-3xl font-semibold text-texto">{n}</dt>
                  <dd className="mt-1 text-xs leading-snug text-texto-suave">{t}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <HuecoFoto texto="Foto de la doctora" className="aspect-[4/5] w-full" />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-borde bg-superficie p-4 shadow-lg sm:-left-8">
              <IconoDiente className="h-10 w-10" />
              <div>
                <p className="text-sm font-semibold text-texto">Primera visita</p>
                <p className="text-xs text-texto-suave">Diagnóstico y plan personalizado</p>
              </div>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Valores */}
      <section className="py-16">
        <Contenedor>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v) => (
              <div key={v.titulo} className="rounded-2xl border border-borde bg-superficie p-6">
                <div className="h-1 w-10 rounded-full bg-acento" />
                <h3 className="mt-4 text-xl font-semibold text-texto">{v.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-suave">{v.texto}</p>
              </div>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Servicios destacados */}
      <section className="bg-fondo-alt py-20">
        <Contenedor>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <TituloSeccion
              etiqueta="Tratamientos"
              titulo="Todo lo que tu sonrisa necesita"
              texto="Desde la revisión anual hasta la ortodoncia más avanzada, en un mismo lugar."
            />
            <Boton href="/servicios" variante="secundario">
              Todos los servicios →
            </Boton>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group rounded-2xl border border-borde bg-superficie p-7 transition-all hover:-translate-y-1 hover:border-primario hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primario-suave text-primario">
                  <IconoServicio icono={s.icono} />
                </span>
                <p className="mt-5 text-xs font-medium uppercase tracking-widest text-texto-suave">
                  {s.categoria}
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-texto">{s.nombre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-suave">{s.resumen}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-primario group-hover:underline">
                  Saber más
                </span>
              </Link>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Sobre la doctora */}
      <section className="py-20">
        <Contenedor className="grid items-center gap-12 md:grid-cols-2">
          <HuecoFoto texto="Foto de la clínica" className="aspect-[4/3] w-full" />
          <div>
            <TituloSeccion
              etiqueta="Quiénes somos"
              titulo="Una clínica con nombre propio"
              texto="Detrás de cada tratamiento está la doctora Manuela A. Caro. Te atiende ella personalmente, desde la primera visita hasta la última revisión."
            />
            <ul className="mt-6 space-y-3 text-texto-suave">
              {[
                "Licenciada en Odontología",
                "Máster en Ortodoncia y Ortopedia Dentofacial",
                "Formación continua en ortodoncia invisible",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-acento" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Boton href="/quienes-somos">Conoce a la doctora</Boton>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Cómo trabajamos */}
      <section className="bg-primario-oscuro py-20 text-white">
        <Contenedor>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-acento">
            Cómo trabajamos
          </p>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold sm:text-5xl">
            Paso a paso, contigo
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <li key={p.n} className="border-t border-white/20 pt-6">
                <span className="font-serif text-4xl text-acento">{p.n}</span>
                <h3 className="mt-3 text-2xl font-semibold">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Testimonios */}
      <section className="py-20">
        <Contenedor>
          <TituloSeccion etiqueta="Opiniones" titulo="Lo que dicen nuestros pacientes" centrado />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonios.map((t) => (
              <figure key={t.autor} className="rounded-2xl border border-borde bg-superficie p-7">
                <div className="text-acento" aria-label="5 estrellas">★★★★★</div>
                <blockquote className="mt-4 font-serif text-xl leading-snug text-texto">
                  “{t.texto}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-texto-suave">— {t.autor}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-texto-suave">
            Opiniones de ejemplo para la maqueta: se sustituirán por reseñas reales.
          </p>
        </Contenedor>
      </section>

      {/* Llamada a la acción */}
      <section>
        <Contenedor>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-primario-suave p-10 md:flex-row md:items-center md:p-14">
            <div>
              <h2 className="text-4xl font-semibold text-texto">¿Hablamos de tu sonrisa?</h2>
              <p className="mt-3 max-w-lg text-texto-suave">
                Pide tu primera cita y te haremos una valoración completa sin compromiso.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Boton href="/contacto#cita">Pedir cita</Boton>
              <a
                href={`tel:${clinica.telefono.replace(/\s/g, "")}`}
                className="inline-flex items-center rounded-full border border-primario px-6 py-3 text-sm font-semibold text-primario-oscuro"
              >
                {clinica.telefono}
              </a>
            </div>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
