import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SelloInvisalign } from "@/components/ImagenClinica";
import { EmblemaMC } from "@/components/Logo";
import { Boton, Contenedor, Etiqueta, HuecoFoto, TituloSeccion } from "@/components/ui";
import { clinica } from "@/lib/clinica";
import { enlaceWhatsApp, mensajeServicio } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Dra. Manuela A. Caro, especialista en Ortodoncia y Ortopedia de los Maxilares (UBA), proveedora certificada de Invisalign® y coautora de publicaciones de divulgación científica en ortodoncia.",
};

// Cambiar a true cuando tengamos fotos reales del consultorio.
const MOSTRAR_FOTOS_CONSULTORIO = false;

const cifras = [
  { n: "+10", t: "años de experiencia" },
  { n: "Invisalign®", t: "proveedora certificada" },
  { n: "UBA", t: "especialista en Ortodoncia" },
  { n: "2019", t: "trabajando con alineadores" },
];

const trayectoria = [
  {
    años: "2013 – 2017",
    titulo: "Odontóloga",
    lugar: "Facultad de Odontología · Universidad de Buenos Aires (UBA)",
  },
  {
    años: "2018 – 2025",
    titulo: "Docente universitaria · Ayudante de Primera",
    lugar: "Cátedra de Odontología Integral Adultos · Facultad de Odontología, UBA",
  },
  {
    años: "2021 – 2024",
    titulo: "Especialista en Ortodoncia y Ortopedia de los Maxilares",
    lugar: "Carrera de Especialización · Facultad de Odontología, UBA. Título de especialista expedido.",
  },
  {
    años: "Publicaciones",
    titulo: "Coautora de libros y artículos de divulgación científica",
    lugar: "Sobre odontología y ortodoncia.",
  },
  {
    años: "Actualidad",
    titulo: "Proveedora certificada de Invisalign®",
    lugar: "Habilitada para planificar y tratar con el sistema de alineadores Invisalign®.",
  },
];

const areas = [
  "Ortodoncia convencional",
  "Ortodoncia con alineadores · Invisalign®",
  "Ortopedia funcional de los maxilares",
  "Escaneo intraoral y odontología digital",
  "Diagnóstico y planificación ortodóncica",
  "Odontología integral, estética y rehabilitación adhesiva",
];

const filosofia = [
  {
    titulo: "Escuchar primero",
    texto:
      "Cada paciente es diferente. Antes de proponer nada, quiero entender qué te preocupa y qué esperás de tu tratamiento.",
  },
  {
    titulo: "Explicar con claridad",
    texto:
      "Vas a saber en todo momento qué vamos a hacer, por qué y cuánto va a costar. Sin sorpresas.",
  },
  {
    titulo: "Tratar con delicadeza",
    texto:
      "Trabajo con calma y cuidando tu comodidad, para que ir al dentista deje de ser un mal trago.",
  },
];

export default function QuienesSomos() {
  return (
    <>
      {/* Presentación */}
      <section className="bg-fondo-alt py-16 md:py-24">
        <Contenedor className="grid items-center gap-16 md:grid-cols-[1.15fr_1fr]">
          <div>
            <Etiqueta>Quiénes somos</Etiqueta>
            <h1 className="mt-6 text-[3.4rem] font-light leading-[1.05] text-texto sm:text-[4.6rem]">
              Hola, soy <span className="italic text-primario">Manuela</span>.
            </h1>
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.28em] text-primario-oscuro">
              Especialista en Ortodoncia y Ortopedia de los Maxilares
            </p>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.85] text-texto-suave">
              <p>
                Soy odontóloga egresada de la Universidad de Buenos Aires y especialista en
                Ortodoncia y Ortopedia de los Maxilares por la misma universidad. Trabajo en
                consultorios de la Ciudad de Buenos Aires tratando a niños,
                adolescentes y adultos.
              </p>
              <p>
                Además, participé como coautora en libros y artículos de divulgación
                científica sobre odontología y ortodoncia, porque compartir el conocimiento
                también es parte de cuidar la salud de mis pacientes.
              </p>
              <p>
                Trabajo con ortodoncia convencional, ortopedia funcional y alineadores
                transparentes, con diagnóstico y planificación digital. Soy{" "}
                <strong className="font-normal text-texto">proveedora certificada de Invisalign®</strong>.
              </p>
            </div>
            <p className="mt-6 text-sm text-texto-suave">
              {clinica.doctora} · {clinica.matricula}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
            <Image
              src="/dra-manuela-caro-bata.jpg"
              alt="Dra. Manuela A. Caro con bata blanca"
              width={940}
              height={1254}
              priority
              sizes="(min-width: 768px) 384px, 85vw"
              className="relative aspect-[3/4] w-full rounded-t-full bg-white object-cover"
            />
            <SelloInvisalign className="absolute -bottom-6 -left-2 sm:-left-10" />
          </div>
        </Contenedor>
      </section>

      {/* Cifras */}
      <section className="border-b border-borde py-16">
        <Contenedor>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {cifras.map((c) => (
              <div key={c.t} className="border-l border-acento/50 px-6">
                <dt className={`font-serif font-light text-primario-oscuro ${c.n.length > 4 ? "text-[2.1rem] leading-[3rem]" : "text-5xl"}`}>{c.n}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase leading-snug tracking-[0.2em] text-texto-suave">{c.t}</dd>
              </div>
            ))}
          </dl>
        </Contenedor>
      </section>

      {/* Invisalign */}
      <section className="py-28">
        <Contenedor>
          <div className="relative overflow-hidden bg-primario-oscuro px-8 py-14 text-white sm:px-14">
            <EmblemaMC
              className="pointer-events-none absolute -bottom-16 -right-10 h-80 w-80 opacity-[0.08]"
              color="#fff"
            />
            <div className="relative max-w-2xl">
              <p className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.32em] text-acento">
                <span className="h-px w-8 bg-acento" />
                Ortodoncia invisible
              </p>
              <h2 className="mt-4 text-4xl font-light sm:text-5xl">
                Proveedora certificada <span className="italic">Invisalign®</span>
              </h2>
              <p className="mt-5 leading-[1.85] text-white/80">
                Estoy autorizada para diagnosticar, planificar y tratar con Invisalign®, un sistema de
                alineadores transparentes reconocido internacionalmente. Trabajo con
                alineadores y escaneo intraoral desde 2019: con un escaneo 3D de tu boca
                diseñamos todo el tratamiento y podés ver una simulación del resultado antes de
                empezar.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/servicios/ortodoncia-invisible"
                  className="inline-flex items-center rounded-none bg-white px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primario-oscuro"
                >
                  Conocer el tratamiento
                </Link>
                <Link
                  href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center rounded-none border border-white/40 px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white hover:bg-white/10"
                >
                  Pedir turno
                </Link>
              </div>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Trayectoria */}
      <section className="bg-fondo-alt py-28">
        <Contenedor className="grid gap-16 md:grid-cols-[1fr_1.3fr]">
          <div>
            <TituloSeccion
              etiqueta="Trayectoria"
              titulo="Formación académica y experiencia"
              texto="Una carrera construida en la Universidad de Buenos Aires, entre la práctica clínica diaria, la docencia y la divulgación científica."
            />
            <h3 className="mt-12 text-2xl text-texto">Áreas de práctica</h3>
            <ul className="mt-4 space-y-3">
              {areas.map((a) => (
                <li key={a} className="flex gap-3 text-texto-suave">
                  <span className="text-acento">✦</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <ol className="relative space-y-10 border-l border-acento/50 pl-8">
            {trayectoria.map((t) => (
              <li key={t.titulo} className="relative">
                <span className="absolute -left-[2.35rem] top-2 h-3 w-3 rounded-full border border-acento bg-fondo-alt" />
                <p className="text-[0.65rem] uppercase tracking-[0.28em] text-primario">{t.años}</p>
                <h3 className="mt-2 text-2xl leading-snug text-texto">{t.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-texto-suave">{t.lugar}</p>
              </li>
            ))}
            <li className="relative">
              <span className="absolute -left-[2.35rem] top-2 h-3 w-3 rounded-full border border-acento bg-fondo-alt" />
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-primario">Trayectoria clínica</p>
              <h3 className="mt-2 text-2xl leading-snug text-texto">Práctica clínica en la Ciudad de Buenos Aires</h3>
              <p className="mt-1 text-sm leading-relaxed text-texto-suave">
                Ortodoncia convencional y con alineadores, ortopedia funcional de los maxilares,
                odontología general, estética y rehabilitación adhesiva en distintos consultorios
                de CABA.
              </p>
            </li>
          </ol>
        </Contenedor>
      </section>

      {/* Filosofía */}
      <section className="py-28">
        <Contenedor>
          <TituloSeccion etiqueta="Mi forma de trabajar" titulo="Odontología de confianza" centrado />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {filosofia.map((f, i) => (
              <div key={f.titulo} className="border-t border-acento/60 pt-8">
                <span className="font-serif text-5xl font-light italic text-acento">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-normal text-texto">{f.titulo}</h3>
                <p className="mt-3 leading-relaxed text-texto-suave">{f.texto}</p>
              </div>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* La consulta: se muestra cuando haya fotos reales */}
      {MOSTRAR_FOTOS_CONSULTORIO && (
      <section className="bg-fondo-alt py-28">
        <Contenedor>
          <TituloSeccion
            etiqueta="La consulta"
            titulo="Un espacio pensado para vos"
            texto="Un ambiente tranquilo y luminoso, con tecnología digital para un diagnóstico preciso."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <HuecoFoto texto="Recepción" className="aspect-square" />
            <HuecoFoto texto="Consultorio" className="aspect-square" />
            <HuecoFoto texto="Escáner intraoral" className="aspect-square" />
          </div>
          <div className="mt-12 text-center">
            <Boton href={enlaceWhatsApp()}>Pedí tu turno</Boton>
          </div>
        </Contenedor>
      </section>
      )}
    </>
  );
}
