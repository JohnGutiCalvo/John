import Link from "next/link";
import { IconoServicio } from "@/components/IconoServicio";
import { FotoDoctora } from "@/components/FotoDoctora";
import { ImagenClinica, type VarianteImagen } from "@/components/ImagenClinica";
import { EmblemaMC } from "@/components/Logo";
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
  { n: "01", titulo: "Primera consulta", texto: "Conocemos tu caso y resolvemos tus dudas." },
  { n: "02", titulo: "Diagnóstico", texto: "Exploración, radiografías y estudio detallado." },
  { n: "03", titulo: "Plan a medida", texto: "Te proponemos el tratamiento y su presupuesto." },
  { n: "04", titulo: "Seguimiento", texto: "Te acompañamos hasta el final y después." },
];

// Opiniones: activar solo con reseñas reales y con autorización escrita de cada paciente.
const MOSTRAR_OPINIONES = false;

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

// Opción elegida para la imagen de «Un consultorio con nombre propio».
// Alternativas: "doctora" | "combinada" | "logo" | "clinica" (ver /propuestas).
const VARIANTE_IMAGEN_CLINICA: VarianteImagen = "doctora";

export default function Inicio() {
  const destacados = servicios.filter((s) => s.destacado);

  return (
    <>
      {/* Portada */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-fondo-alt to-fondo" />
        <Contenedor className="grid items-center gap-16 py-16 md:grid-cols-[1.1fr_1fr] md:py-28">
          <div>
            <Etiqueta>Odontología · Ortodoncia</Etiqueta>
            <h1 className="mt-6 text-[3.4rem] font-light leading-[1] text-texto sm:text-[5rem]">
              Tu sonrisa,
              <br />
              <span className="italic text-primario">en buenas manos</span>
            </h1>
            <p className="mt-8 max-w-md text-[1.05rem] leading-[1.8] text-texto-suave">
              Soy la {clinica.doctora}, especialista en Ortodoncia y Ortopedia de los
              Maxilares por la Universidad de Buenos Aires y proveedora certificada de
              Invisalign®. Cuido la salud y la estética de tu sonrisa con un trato cercano
              y tratamientos pensados para vos.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Boton href="/contacto#cita">Pedir primer turno</Boton>
              <Boton href="/servicios" variante="secundario">
                Ver tratamientos
              </Boton>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 divide-x divide-borde border-t border-borde pt-8">
              {[
                ["+8", "años de experiencia"],
                ["7", "años docente en la UBA"],
                ["UBA", "especialista en ortodoncia"],
              ].map(([n, t]) => (
                <div key={t} className="px-4 first:pl-0">
                  <dt className="font-serif text-4xl font-light text-primario-oscuro">{n}</dt>
                  <dd className="mt-2 text-[0.65rem] uppercase leading-snug tracking-[0.18em] text-texto-suave">{t}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[26rem] px-4 sm:px-0">
            <FotoDoctora prioridad />
            <div className="absolute -bottom-8 -left-4 flex items-center gap-4 border border-borde bg-superficie px-6 py-5 shadow-[0_30px_60px_-30px_rgba(60,30,40,.4)] sm:-left-12">
              <EmblemaMC className="h-12 w-12" />
              <div>
                <p className="font-serif text-xl text-texto">Primera consulta</p>
                <p className="text-xs text-texto-suave">Diagnóstico y plan personalizado</p>
              </div>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Valores */}
      <section className="py-24">
        <Contenedor>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v) => (
              <div key={v.titulo} className="border-t border-acento/60 pt-6">
                <h3 className="text-2xl font-normal text-texto">{v.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-suave">{v.texto}</p>
              </div>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Servicios destacados */}
      <section className="bg-fondo-alt py-28">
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
                className="group border border-borde bg-superficie p-9 transition-all duration-500 hover:-translate-y-1 hover:border-primario hover:shadow-[0_20px_40px_-24px_rgba(60,30,40,.35)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primario-suave text-primario">
                  <IconoServicio icono={s.icono} />
                </span>
                <p className="mt-6 text-[0.62rem] uppercase tracking-[0.3em] text-acento">
                  {s.categoria}
                </p>
                <h3 className="mt-2 text-[1.9rem] font-normal leading-tight text-texto">{s.nombre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-texto-suave">{s.resumen}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-primario-oscuro">
                  <span className="h-px w-6 bg-acento transition-all group-hover:w-10" />
                  Saber más
                </span>
              </Link>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Sobre la doctora */}
      <section className="py-28">
        <Contenedor className="grid items-center gap-20 md:grid-cols-2">
          <ImagenClinica variante={VARIANTE_IMAGEN_CLINICA} />
          <div>
            <TituloSeccion
              etiqueta="Quiénes somos"
              titulo="Un consultorio con nombre propio"
              texto="Detrás de cada tratamiento está la doctora Manuela A. Caro, especialista en ortodoncia por la UBA, con más de ocho años de práctica clínica y siete años como docente universitaria. Te atiende ella personalmente, desde la primera consulta hasta el último control."
            />
            <ul className="mt-6 space-y-3 text-texto-suave">
              {[
                "Especialista en Ortodoncia y Ortopedia de los Maxilares (UBA)",
                "Proveedora certificada de Invisalign®",
                "Docente de la Facultad de Odontología de la UBA (2018–2025)",
                "Niños, adolescentes y adultos",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-acento" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Boton href="/quienes-somos">Conocé a la doctora</Boton>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Cómo trabajamos */}
      <section className="relative overflow-hidden bg-primario-oscuro py-28 text-white">
        <EmblemaMC
          className="pointer-events-none absolute -right-16 -top-10 h-[26rem] w-[26rem] opacity-[0.07]"
          color="#fff"
        />
        <Contenedor className="relative">
          <p className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.32em] text-acento">
            <span className="h-px w-8 bg-acento" />
            Cómo trabajamos
          </p>
          <h2 className="mt-4 max-w-xl text-4xl font-light sm:text-[3.4rem]">
            Paso a paso, con vos
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <li key={p.n} className="border-t border-acento/40 pt-8">
                <span className="font-serif text-5xl font-light italic text-acento">{p.n}</span>
                <h3 className="mt-3 text-2xl font-normal">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Testimonios: ocultos hasta tener reseñas reales y autorizadas por los pacientes */}
      {MOSTRAR_OPINIONES && (
      <section className="py-28">
        <Contenedor>
          <TituloSeccion etiqueta="Opiniones" titulo="Lo que dicen nuestros pacientes" centrado />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonios.map((t) => (
              <figure key={t.autor} className="border border-borde bg-superficie p-10 text-center">
                <div className="text-sm tracking-[0.3em] text-acento" aria-label="5 estrellas">★★★★★</div>
                <blockquote className="mt-6 font-serif text-2xl font-light italic leading-snug text-texto">
                  “{t.texto}”
                </blockquote>
                <figcaption className="mt-6 text-[0.65rem] uppercase tracking-[0.3em] text-texto-suave">{t.autor}</figcaption>
              </figure>
            ))}
          </div>
        </Contenedor>
      </section>
      )}

      <div className="py-14" aria-hidden="true" />

      {/* Llamada a la acción */}
      <section>
        <Contenedor>
          <div className="relative flex flex-col items-start justify-between gap-8 border border-acento/50 bg-primario-suave p-10 outline outline-1 outline-offset-[-12px] outline-acento/30 md:flex-row md:items-center md:p-16">
            <div>
              <h2 className="text-4xl font-light text-texto sm:text-5xl">¿Hablamos de <span className="italic text-primario">tu sonrisa</span>?</h2>
              <p className="mt-3 max-w-lg text-texto-suave">
                Pedí tu primer turno y te haremos una valoración completa sin compromiso.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Boton href="/contacto#cita">Pedir turno</Boton>
              <a
                href={`tel:${clinica.telefono.replace(/\s/g, "")}`}
                className="inline-flex items-center rounded-none border border-primario px-6 py-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primario-oscuro"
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
