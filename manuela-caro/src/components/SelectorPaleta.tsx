"use client";

import { useEffect, useState } from "react";
import { CLAVE, paletas, type IdPaleta } from "@/lib/paletas";

export function aplicarPaleta(id: IdPaleta) {
  document.documentElement.dataset.paleta = id;
  try {
    localStorage.setItem(CLAVE, id);
  } catch {}
  window.dispatchEvent(new CustomEvent("mc-paleta", { detail: id }));
}

export function usePaleta(): IdPaleta {
  const [actual, setActual] = useState<IdPaleta>("salvia");
  useEffect(() => {
    const leer = () =>
      setActual((document.documentElement.dataset.paleta as IdPaleta) || "salvia");
    leer();
    window.addEventListener("mc-paleta", leer);
    return () => window.removeEventListener("mc-paleta", leer);
  }, []);
  return actual;
}

// Botón flotante para probar las paletas en cualquier página (solo maqueta).
export function SelectorPaleta() {
  const actual = usePaleta();
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {abierto && (
        <div className="mb-3 w-64 rounded-2xl border border-borde bg-superficie p-4 shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-texto-suave">
            Propuestas de color
          </p>
          <ul className="mt-3 space-y-1">
            {paletas.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => aplicarPaleta(p.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm transition-colors ${
                    actual === p.id ? "bg-primario-suave font-semibold" : "hover:bg-fondo-alt"
                  }`}
                >
                  <span className="flex -space-x-1">
                    {p.colores.slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="h-5 w-5 rounded-full border-2 border-white"
                        style={{ background: c }}
                      />
                    ))}
                  </span>
                  {p.nombre}
                </button>
              </li>
            ))}
          </ul>
          <a href="/propuestas" className="mt-3 block text-center text-xs font-semibold text-primario hover:underline">
            Ver propuestas de color y logo →
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-borde bg-superficie px-4 py-2.5 text-sm font-medium text-texto shadow-lg"
        aria-expanded={abierto}
      >
        <span className="h-4 w-4 rounded-full bg-primario" />
        {abierto ? "Cerrar" : "Probar colores"}
      </button>
    </div>
  );
}
