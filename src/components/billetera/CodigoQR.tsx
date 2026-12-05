"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

/** Dibuja `valor` como QR en SVG. Corrección "M": aguanta pantallas con reflejo. */
export function CodigoQR({ valor, etiqueta, className = "" }: { valor: string; etiqueta: string; className?: string }) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let vigente = true;
    QRCode.toString(valor, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#13201a", light: "#ffffff" } })
      .then((s) => vigente && setSvg(s))
      .catch(() => vigente && setSvg(null));
    return () => {
      vigente = false;
    };
  }, [valor]);

  return (
    <div
      role="img"
      aria-label={etiqueta}
      className={`aspect-square w-full overflow-hidden rounded-2xl bg-white p-2 shadow-inner [&>svg]:h-full [&>svg]:w-full ${className}`}
      // El SVG lo genera la librería a partir de nuestro propio texto: no hay HTML de terceros.
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}
