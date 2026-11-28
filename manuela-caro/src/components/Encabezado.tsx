"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { enlaces } from "@/lib/navegacion";
import { Logo } from "./Logo";


export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) =>
    href === "/" ? ruta === "/" : ruta.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-borde/70 bg-fondo/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Inicio" onClick={() => setAbierto(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activo(e.href)
                  ? "bg-primario-suave text-primario-oscuro"
                  : "text-texto-suave hover:text-texto"
              }`}
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href="/contacto#cita"
            className="ml-3 rounded-full bg-primario px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primario-oscuro"
          >
            Pedir cita
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-texto md:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {abierto && (
        <nav className="border-t border-borde bg-fondo px-4 pb-6 pt-2 md:hidden" aria-label="Móvil">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className={`block rounded-xl px-4 py-3 text-base font-medium ${
                activo(e.href) ? "bg-primario-suave text-primario-oscuro" : "text-texto"
              }`}
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href="/contacto#cita"
            onClick={() => setAbierto(false)}
            className="mt-3 block rounded-full bg-primario px-5 py-3 text-center font-semibold text-white"
          >
            Pedir cita
          </Link>
        </nav>
      )}
    </header>
  );
}
