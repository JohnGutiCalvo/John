"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Acceso rápido a publicar desde el móvil, salvo cuando ya estás publicando. */
export function BotonPublicarFlotante() {
  const ruta = usePathname();
  if (ruta.startsWith("/publicar")) return null;

  return (
    <Link
      href="/publicar"
      className="boton-primario fixed bottom-5 left-1/2 z-30 -translate-x-1/2 shadow-lg shadow-marca-600/30 sm:hidden"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
      </svg>
      Publicar gratis
    </Link>
  );
}
