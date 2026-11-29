"use client";

import { useState } from "react";

// Comparador antes / después con un deslizador.
function Imagen({ src, etiqueta }: { src: string; etiqueta: string }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={etiqueta} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
  ) : (
    <div
      className={`absolute inset-0 flex items-center justify-center ${
        etiqueta === "Antes" ? "bg-[#e9dcd8]" : "bg-primario-suave"
      }`}
    >
      <span className="text-[0.65rem] uppercase tracking-[0.3em] text-texto-suave">Foto {etiqueta.toLowerCase()}</span>
    </div>
  );
}

export function AntesDespues({ antes, despues }: { antes: string; despues: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-fondo-alt">
      <Imagen src={despues} etiqueta="Después" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Imagen src={antes} etiqueta="Antes" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-acento bg-white text-primario-oscuro shadow">
          ‹›
        </span>
      </div>
      <span className="absolute left-3 top-3 bg-white/90 px-2 py-1 text-[0.6rem] uppercase tracking-[0.25em] text-texto">Antes</span>
      <span className="absolute right-3 top-3 bg-white/90 px-2 py-1 text-[0.6rem] uppercase tracking-[0.25em] text-texto">Después</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Comparar antes y después"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
