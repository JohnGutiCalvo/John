import type { Caso } from "@/lib/casos";
import { servicioPorSlug } from "@/lib/servicios";
import { AntesDespues } from "./AntesDespues";

export function TarjetaCaso({ caso }: { caso: Caso }) {
  const s = servicioPorSlug(caso.servicio);
  return (
    <article className="border border-borde bg-superficie">
      <AntesDespues antes={caso.antes} despues={caso.despues} />
      <div className="p-6">
        {s && <p className="text-[0.62rem] uppercase tracking-[0.3em] text-acento">{s.nombre}</p>}
        <h3 className="mt-2 text-2xl text-texto">{caso.titulo}</h3>
        <p className="mt-1 text-sm leading-relaxed text-texto-suave">{caso.descripcion}</p>
        {caso.duracion && (
          <p className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-primario">Duración · {caso.duracion}</p>
        )}
      </div>
    </article>
  );
}

export function AvisoCasos() {
  return (
    <p className="mt-8 text-xs leading-relaxed text-texto-suave">
      Imágenes publicadas con el consentimiento expreso de cada paciente. Los resultados dependen de las
      características de cada caso y no constituyen una garantía.
    </p>
  );
}
