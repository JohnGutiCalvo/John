"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { enlaces } from "@/lib/navegacion";
import { Logo } from "./Logo";
import { enlaceWhatsApp, mensajeServicio } from "@/lib/whatsapp";


export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) =>
    href === "/" ? ruta === "/" : ruta.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-borde/60 bg-fondo/85 backdrop-blur">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Inicio" onClick={() => setAbierto(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-0 xl:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className={`relative whitespace-nowrap px-3.5 py-2 text-[0.68rem] font-normal uppercase tracking-[0.22em] transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:bg-acento after:transition-transform ${
                activo(e.href)
                  ? "text-primario-oscuro after:scale-x-100"
                  : "text-texto-suave after:scale-x-0 hover:text-texto hover:after:scale-x-100"
              }`}
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer"
            className="ml-4 whitespace-nowrap rounded-none bg-primario-oscuro px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-primario"
          >
            Pedir turno
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-texto xl:hidden"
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
        <nav className="border-t border-borde bg-fondo px-4 pb-6 pt-2 xl:hidden" aria-label="Móvil">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className={`block rounded-sm px-4 py-3 text-base font-medium ${
                activo(e.href) ? "bg-primario-suave text-primario-oscuro" : "text-texto"
              }`}
            >
              {e.texto}
            </Link>
          ))}
          <Link
            href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer"
            onClick={() => setAbierto(false)}
            className="mt-3 block rounded-none bg-primario-oscuro px-5 py-3 text-center text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white"
          >
            Pedir turno
          </Link>
        </nav>
      )}
    </header>
  );
}
