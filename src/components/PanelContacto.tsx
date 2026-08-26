"use client";

import { useState } from "react";
import type { AnuncioPublico } from "@/lib/types";
import { whatsappLink } from "@/lib/format";

export function PanelContacto({ anuncio }: { anuncio: AnuncioPublico }) {
  const [visible, setVisible] = useState(false);

  const mensaje = `Hola, vi tu anuncio "${anuncio.titulo}" en DólarTienda y me interesa.`;

  return (
    <div className="space-y-3">
      <a
        href={whatsappLink(anuncio.contacto.whatsapp, mensaje)}
        target="_blank"
        rel="noopener noreferrer"
        className="boton-primario w-full py-3 text-base"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.05L2 22l5.1-1.33A10 10 0 1 0 12 2Zm5.5 14.1c-.24.67-1.4 1.28-1.93 1.32-.5.04-1.1.2-3.63-.9-3.05-1.33-4.98-4.5-5.13-4.71-.15-.21-1.22-1.63-1.22-3.11 0-1.48.77-2.2 1.05-2.5.27-.3.6-.38.8-.38h.57c.19 0 .43-.03.67.51.24.55.83 1.9.9 2.04.07.14.12.3.02.49-.1.19-.15.3-.3.47-.14.16-.3.36-.43.49-.15.14-.3.3-.13.58.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.13.63-.08.17-.2.72-.84.92-1.13.19-.3.39-.24.65-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        Escribir por WhatsApp
      </a>

      {visible ? (
        <a
          href={`tel:${anuncio.contacto.whatsapp.replace(/\D/g, "")}`}
          className="boton-secundario w-full py-3 text-base"
        >
          📞 {anuncio.contacto.whatsapp}
        </a>
      ) : (
        <button type="button" onClick={() => setVisible(true)} className="boton-secundario w-full py-3">
          Ver número de teléfono
        </button>
      )}

      {anuncio.contacto.email && visible && (
        <a
          href={`mailto:${anuncio.contacto.email}?subject=${encodeURIComponent(anuncio.titulo)}`}
          className="block text-center text-sm text-marca-700 hover:underline"
        >
          {anuncio.contacto.email}
        </a>
      )}
    </div>
  );
}
