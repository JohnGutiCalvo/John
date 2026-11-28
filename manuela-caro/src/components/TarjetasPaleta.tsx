"use client";

import { paletas } from "@/lib/paletas";
import { aplicarPaleta, usePaleta } from "./SelectorPaleta";

export function TarjetasPaleta() {
  const actual = usePaleta();
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {paletas.map((p, i) => (
        <article
          key={p.id}
          className={`overflow-hidden rounded-sm border bg-superficie ${
            actual === p.id ? "border-primario ring-2 ring-primario/30" : "border-borde"
          }`}
        >
          <div className="flex h-28">
            {p.colores.map((c, j) => (
              <div key={c} className="flex flex-1 items-end p-2" style={{ background: c }}>
                <span className={`text-[0.65rem] font-mono ${j < 3 ? "text-white/90" : "text-black/50"}`}>
                  {c}
                </span>
              </div>
            ))}
          </div>
          <div className="p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-texto-suave">
              Propuesta {i + 1}
            </p>
            <h3 className="mt-1 text-2xl font-normal text-texto">{p.nombre}</h3>
            <p className="mt-2 text-sm leading-relaxed text-texto-suave">{p.descripcion}</p>
            <button
              type="button"
              onClick={() => aplicarPaleta(p.id)}
              className={`mt-5 rounded-none px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] ${
                actual === p.id
                  ? "bg-primario-suave text-primario-oscuro"
                  : "bg-primario-oscuro text-white hover:bg-primario"
              }`}
            >
              {actual === p.id ? "✓ Aplicada" : "Aplicar a la web"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
