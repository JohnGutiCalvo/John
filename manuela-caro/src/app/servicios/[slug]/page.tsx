import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconoServicio } from "@/components/IconoServicio";
import { Boton, Contenedor, Etiqueta, HuecoFoto, Pendiente } from "@/components/ui";
import { servicioPorSlug, servicios } from "@/lib/servicios";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = servicioPorSlug(slug);
  return s ? { title: s.nombre, description: s.resumen } : {};
}

// Plantilla de cada servicio. Cuando la doctora nos pase la explicación de
// cada tratamiento, rellenaremos estas secciones.
export default async function Servicio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicioPorSlug(slug);
  if (!s) notFound();

  const relacionados = servicios
    .filter((o) => o.categoria === s.categoria && o.slug !== s.slug)
    .slice(0, 3);

  const bloques = [
    { titulo: "¿En qué consiste?", texto: "Explicación del tratamiento." },
    { titulo: "¿Para quién está indicado?", texto: "Casos y pacientes en los que se recomienda." },
    { titulo: "¿Cómo es el proceso?", texto: "Fases, número de visitas y duración aproximada." },
    { titulo: "Ventajas", texto: "Beneficios y resultados que se pueden esperar." },
  ];

  return (
    <>
      <section className="bg-fondo-alt py-14 md:py-20">
        <Contenedor className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <nav className="text-sm text-texto-suave" aria-label="Ruta">
              <Link href="/servicios" className="hover:text-texto">
                Servicios
              </Link>{" "}
              / <span>{s.categoria}</span>
            </nav>
            <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-superficie text-primario shadow-sm">
              <IconoServicio icono={s.icono} className="h-7 w-7" />
            </span>
            <h1 className="mt-5 text-5xl font-semibold leading-tight text-texto">{s.nombre}</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-texto-suave">{s.resumen}</p>
            <div className="mt-8">
              <Boton href="/contacto#cita">Pedir cita para este tratamiento</Boton>
            </div>
          </div>
          <HuecoFoto texto="Imagen del tratamiento" className="aspect-[4/3] w-full" />
        </Contenedor>
      </section>

      <Contenedor className="grid gap-12 py-16 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <p className="rounded-xl border border-dashed border-acento/60 bg-acento/5 p-4 text-sm text-texto-suave">
            <Pendiente>Pendiente</Pendiente> Aquí irá la explicación detallada que nos pase la
            doctora para este tratamiento.
          </p>
          {bloques.map((b) => (
            <section key={b.titulo}>
              <h2 className="text-3xl font-semibold text-texto">{b.titulo}</h2>
              <p className="mt-3 leading-relaxed text-texto-suave">{b.texto}</p>
            </section>
          ))}
          <section>
            <h2 className="text-3xl font-semibold text-texto">Preguntas frecuentes</h2>
            <div className="mt-4 divide-y divide-borde rounded-2xl border border-borde bg-superficie">
              {["¿Duele?", "¿Cuánto dura el tratamiento?", "¿Cuánto cuesta?"].map((q) => (
                <details key={q} className="group p-5">
                  <summary className="cursor-pointer list-none font-medium text-texto">
                    {q}
                    <span className="float-right text-primario group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-texto-suave">Respuesta pendiente.</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-primario p-7 text-white">
            <Etiqueta>
              <span className="text-white/80">Primera visita</span>
            </Etiqueta>
            <p className="mt-3 font-serif text-2xl leading-snug">
              Te explicamos tu caso y las opciones sin compromiso.
            </p>
            <Link
              href="/contacto#cita"
              className="mt-5 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primario-oscuro"
            >
              Reservar cita
            </Link>
          </div>
          {relacionados.length > 0 && (
            <div className="rounded-2xl border border-borde bg-superficie p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-texto-suave">
                También en {s.categoria}
              </p>
              <ul className="mt-4 space-y-3">
                {relacionados.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/servicios/${r.slug}`} className="flex items-center gap-3 text-texto hover:text-primario">
                      <IconoServicio icono={r.icono} className="h-5 w-5 text-primario" />
                      {r.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Contenedor>
    </>
  );
}
