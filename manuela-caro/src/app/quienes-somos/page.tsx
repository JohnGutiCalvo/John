import type { Metadata } from "next";
import { Boton, Contenedor, Etiqueta, HuecoFoto, TituloSeccion } from "@/components/ui";
import { clinica } from "@/lib/clinica";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Conoce a la Dra. Manuela A. Caro, odontóloga y ortodoncista, y la filosofía de su clínica.",
};

const formacion = [
  { año: "—", titulo: "Licenciatura en Odontología", centro: "Universidad (pendiente)" },
  { año: "—", titulo: "Máster en Ortodoncia y Ortopedia Dentofacial", centro: "Centro (pendiente)" },
  { año: "—", titulo: "Certificación en ortodoncia invisible", centro: "Centro (pendiente)" },
  { año: "—", titulo: "Miembro de sociedades científicas", centro: "Pendiente" },
];

const filosofia = [
  {
    titulo: "Escuchar primero",
    texto:
      "Cada paciente es diferente. Antes de proponer nada, queremos entender qué te preocupa y qué esperas.",
  },
  {
    titulo: "Explicar con claridad",
    texto:
      "Sabrás en todo momento qué vamos a hacer, por qué y cuánto va a costar. Sin sorpresas.",
  },
  {
    titulo: "Tratar con delicadeza",
    texto:
      "Trabajamos con calma y cuidando tu comodidad, para que venir al dentista deje de ser un mal trago.",
  },
];

export default function QuienesSomos() {
  return (
    <>
      <section className="bg-fondo-alt py-16 md:py-24">
        <Contenedor className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
          <div>
            <Etiqueta>Quiénes somos</Etiqueta>
            <h1 className="mt-6 text-[3.4rem] font-light leading-[1.05] text-texto sm:text-[4.6rem]">
              Hola, soy <span className="italic text-primario">Manuela</span>.
            </h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-texto-suave">
              <p>
                Soy odontóloga especializada en ortodoncia. Desde que empecé en esta
                profesión tengo claro que una sonrisa sana cambia la forma en la que
                una persona se siente consigo misma.
              </p>
              <p>
                Por eso fundé esta clínica: un espacio cercano donde cada paciente es
                atendido personalmente, con tiempo, y con tratamientos adaptados a su
                vida, desde los más pequeños hasta los adultos.
              </p>
            </div>
            <p className="mt-6 text-sm text-texto-suave">
              {clinica.doctora} · {clinica.colegiado}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
            <HuecoFoto arco texto="Retrato de la doctora" className="aspect-[3/4] w-full" />
          </div>
        </Contenedor>
      </section>

      <section className="py-28">
        <Contenedor>
          <TituloSeccion
            etiqueta="Nuestra filosofía"
            titulo="Odontología de confianza"
            centrado
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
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

      <section className="bg-fondo-alt py-28">
        <Contenedor className="grid gap-12 md:grid-cols-2">
          <div>
            <TituloSeccion
              etiqueta="Formación"
              titulo="Experiencia y formación continua"
              texto="La odontología avanza muy rápido. Me formo cada año para ofrecerte las técnicas más actuales y seguras."
            />
          </div>
          <ol className="space-y-4">
            {formacion.map((f) => (
              <li key={f.titulo} className="flex gap-5 rounded-sm border border-borde bg-superficie p-5">
                <span className="w-12 shrink-0 font-serif text-2xl text-primario">{f.año}</span>
                <span>
                  <span className="block font-medium text-texto">{f.titulo}</span>
                  <span className="text-sm text-texto-suave">{f.centro}</span>
                </span>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      <section className="py-28">
        <Contenedor>
          <TituloSeccion
            etiqueta="La clínica"
            titulo="Un espacio pensado para ti"
            texto="Instalaciones modernas, luminosas y tranquilas, con la tecnología necesaria para un diagnóstico preciso."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <HuecoFoto texto="Recepción" className="aspect-square" />
            <HuecoFoto texto="Gabinete" className="aspect-square" />
            <HuecoFoto texto="Equipo" className="aspect-square" />
          </div>
          <div className="mt-12 text-center">
            <Boton href="/contacto#cita">Ven a conocernos</Boton>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
