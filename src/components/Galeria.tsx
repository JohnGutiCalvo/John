"use client";

import { useState } from "react";

const SIN_FOTO = "/muestras/sin-foto.svg";

export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const imagenes = fotos.length > 0 ? fotos : [SIN_FOTO];
  const [actual, setActual] = useState(0);

  function mover(delta: number) {
    setActual((i) => (i + delta + imagenes.length) % imagenes.length);
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-borde bg-superficie-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagenes[actual]}
          alt={`${titulo} — foto ${actual + 1} de ${imagenes.length}`}
          className="aspect-4/3 w-full object-cover"
        />

        {imagenes.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
            >
              ›
            </button>
            <span className="insignia absolute bottom-3 right-3 bg-black/60 text-white">
              {actual + 1} / {imagenes.length}
            </span>
          </>
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {imagenes.map((foto, i) => (
            <button
              key={`${foto}-${i}`}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === actual}
              className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                i === actual ? "border-marca-500" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={foto} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
