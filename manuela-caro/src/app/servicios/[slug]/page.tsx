import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconoServicio } from "@/components/IconoServicio";
import { Boton, Contenedor, Etiqueta } from "@/components/ui";
import { IconoInstagram } from "@/components/IconoInstagram";
import { EmblemaMC } from "@/components/Logo";
import { AvisoCasos, TarjetaCaso } from "@/components/TarjetaCaso";
import { casosDeServicio } from "@/lib/casos";
import { clinica } from "@/lib/clinica";
import { contenidoServicios } from "@/lib/contenidoServicios";
import { servicioPorSlug, servicios } from "@/lib/servicios";
import { enlaceWhatsApp, mensajeServicio } from "@/lib/whatsapp";

export const dynamicParams = false;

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
  if (!s) return {};
  const nombre = s.nombre.replace(" · ", ": ");
  return {
    title: { absolute: `${nombre} en CABA | Dra. Manuela A. Caro` },
    description: `${s.resumen} Dra. Manuela A. Caro, especialista en ortodoncia en CABA. Pedí tu turno.`,
    alternates: { canonical: `/servicios/${s.slug}/` },
  };
}

// Página de cada tratamiento. El contenido vive en src/lib/contenidoServicios.ts.
export default async function Servicio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicioPorSlug(slug);
  if (!s) notFound();

  const relacionados = servicios
    .filter((o) => o.categoria === s.categoria && o.slug !== s.slug)
    .slice(0, 3);

  const c = contenidoServicios[s.slug];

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
            <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-sm bg-superficie text-primario ">
              <IconoServicio icono={s.icono} className="h-7 w-7" />
            </span>
            <h1 className="mt-6 text-5xl font-light leading-[1.05] text-texto sm:text-6xl">{s.nombre}</h1>
            <p className="mt-5 max-w-md text-[1.05rem] leading-[1.8] text-texto-suave">{c?.intro ?? s.resumen}</p>
            <div className="mt-8">
              <Boton href={enlaceWhatsApp(mensajeServicio(s.nombre))}>Pedir turno para este tratamiento</Boton>
            </div>
          </div>
          {s.imagen ? (
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.imagen} alt={s.nombre} className="relative aspect-[4/5] w-full rounded-t-full object-cover" />
            </div>
          ) : (
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
              <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-t-full bg-primario-oscuro px-10 text-center text-white">
                <EmblemaMC className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 opacity-[0.08]" color="#fff" />
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-acento/70 text-acento">
                  <IconoServicio icono={s.icono} className="h-9 w-9" />
                </span>
                <span className="mt-6 font-serif text-3xl font-light leading-tight">{s.nombre}</span>
                <span className="mt-3 h-px w-10 bg-acento" />
                <span className="mt-3 text-[0.6rem] uppercase tracking-[0.3em] text-white/70">{s.categoria}</span>
              </div>
            </div>
          )}
        </Contenedor>
      </section>

      <Contenedor className="grid gap-16 py-20 lg:grid-cols-[1fr_320px]">
        <div className="space-y-16">
          {c ? (
            <>
              <section>
                <h2 className="text-4xl font-light text-texto">¿En qué consiste?</h2>
                <div className="mt-4 space-y-4 leading-[1.85] text-texto-suave">
                  {c.consiste.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-4xl font-light text-texto">¿Para quién está indicado?</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {c.indicado.map((t) => (
                    <li key={t} className="flex gap-3 border-t border-borde pt-3 text-texto-suave">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acento" />
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-4xl font-light text-texto">¿Cómo es el proceso?</h2>
                <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                  {c.proceso.map((p, i) => (
                    <li key={p.titulo} className="border-t border-acento/60 pt-4">
                      <span className="font-serif text-3xl font-light italic text-acento">0{i + 1}</span>
                      <h3 className="mt-1 text-2xl text-texto">{p.titulo}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-texto-suave">{p.texto}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-texto-suave">
                  <span className="text-[0.65rem] uppercase tracking-[0.25em] text-primario">Duración orientativa · </span>
                  {c.duracion}
                </p>
              </section>

              <section className="bg-fondo-alt p-8 sm:p-10">
                <h2 className="text-4xl font-light text-texto">Ventajas</h2>
                <ul className="mt-5 space-y-3">
                  {c.ventajas.map((t) => (
                    <li key={t} className="flex gap-3 text-texto-suave">
                      <span className="text-acento">✦</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              {casosDeServicio(s.slug).length > 0 && (
                <section>
                  <h2 className="text-4xl font-light text-texto">Casos de éxito</h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {casosDeServicio(s.slug).map((c) => (
                      <TarjetaCaso key={c.id} caso={c} />
                    ))}
                  </div>
                  <AvisoCasos />
                </section>
              )}

              <section>
                <h2 className="text-4xl font-light text-texto">Preguntas frecuentes</h2>
                <div className="mt-5 divide-y divide-borde border-y border-borde">
                  {c.faqs.map((f) => (
                    <details key={f.p} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-texto">
                        {f.p}
                        <span className="text-2xl font-light text-primario transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-texto-suave">{f.r}</p>
                    </details>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <p className="text-texto-suave">Contenido en preparación.</p>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="bg-primario-oscuro p-8 text-white">
            <Etiqueta>
              <span className="text-white/80">Primera consulta</span>
            </Etiqueta>
            <p className="mt-3 font-serif text-2xl leading-snug">
              Te explicamos tu caso y las opciones sin compromiso.
            </p>
            <Link
              href={enlaceWhatsApp(mensajeServicio(s.nombre))} target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-block rounded-none bg-white px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primario-oscuro"
            >
              Reservar turno
            </Link>
          </div>
          {clinica.instagram && (
            <a
              href={`https://www.instagram.com/${clinica.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-borde bg-superficie p-6 transition-colors hover:border-primario"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primario-suave text-primario">
                <IconoInstagram className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-acento">Casos de éxito</span>
                <span className="mt-1 block font-serif text-lg leading-snug text-texto">
                  Mirá antes y después en @{clinica.instagram}
                </span>
              </span>
            </a>
          )}
          {relacionados.length > 0 && (
            <div className="rounded-sm border border-borde bg-superficie p-6">
              <p className="text-xs font-medium uppercase tracking-widest text-texto-suave">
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
