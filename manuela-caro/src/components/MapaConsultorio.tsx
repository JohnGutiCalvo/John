"use client";

import { useState } from "react";

// Mapa de Google que solo se carga si el visitante lo pide
// (así no se instalan cookies de Google sin su consentimiento).
export function MapaConsultorio({ direccion }: { direccion: string }) {
  const [cargar, setCargar] = useState(false);
  const q = encodeURIComponent(direccion);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-fondo-alt">
        {cargar ? (
          <iframe
            title="Mapa del consultorio"
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button
            type="button"
            onClick={() => setCargar(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-sm text-texto-suave hover:text-texto"
          >
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-primario">Ver mapa</span>
            <span className="text-xs">Al cargarlo se conecta con Google Maps.</span>
          </button>
        )}
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-[0.7rem] uppercase tracking-[0.2em] text-primario-oscuro underline underline-offset-4"
      >
        Cómo llegar →
      </a>
    </div>
  );
}
