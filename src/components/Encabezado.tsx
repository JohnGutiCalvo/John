"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { CATEGORIAS } from "@/lib/categorias";
import { TASA_ARS } from "@/lib/format";
import { BuscadorGlobal } from "./BuscadorGlobal";
import { Logo } from "./Logo";

export function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-borde bg-superficie/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Ir al inicio de DolarShop">
          <Logo />
        </Link>

        <div aria-hidden className="flex-1 md:hidden" />

        <div className="ml-2 hidden flex-1 md:block">
          <Suspense fallback={<div className="h-11" />}>
            <BuscadorGlobal />
          </Suspense>
        </div>

        <span
          title="Tasa de referencia para mostrar el equivalente en pesos (demostración)"
          className="ml-auto hidden whitespace-nowrap rounded-full bg-marca-50 px-3 py-1.5 text-xs font-semibold text-marca-700 2xl:inline-block dark:bg-marca-900/40 dark:text-marca-300"
        >
          US$ 1 = $ {TASA_ARS.toLocaleString("es-AR")}
        </span>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link href="/anuncios" className="boton-fantasma">
            Explorar
          </Link>
          <Link href="/planes" className="boton-fantasma">
            Precios
          </Link>
          <Link href="/tiendas" className="boton-fantasma">
            Para tiendas
          </Link>
          <Link href="/mis-anuncios" className="boton-fantasma">
            Mis anuncios
          </Link>
          <Link href="/billetera" className="boton-fantasma">
            Billetera
          </Link>
        </nav>

        <Link href="/publicar" className="boton-primario hidden sm:inline-flex">
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          Publicar gratis
        </Link>

        <button
          type="button"
          onClick={() => setMenuAbierto((v) => !v)}
          className="boton-secundario px-3 lg:hidden"
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          aria-label="Abrir menú"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Cinta de categorías: navegación rápida en escritorio. */}
      <div className="hidden border-t border-borde lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
          {CATEGORIAS.map((c) => (
            <Link
              key={c.slug}
              href={`/anuncios?categoria=${c.slug}`}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-texto-suave transition hover:bg-superficie-2 hover:text-texto"
            >
              <span aria-hidden className="mr-1.5">
                {c.icono}
              </span>
              {c.nombre}
            </Link>
          ))}
        </div>
      </div>

      {menuAbierto && (
        <div id="menu-movil" className="border-t border-borde bg-superficie px-4 py-4 lg:hidden">
          <Suspense fallback={null}>
            <BuscadorGlobal />
          </Suspense>
          <div className="mt-4 grid grid-cols-2 gap-1">
            {CATEGORIAS.map((c) => (
              <Link
                key={c.slug}
                href={`/anuncios?categoria=${c.slug}`}
                onClick={() => setMenuAbierto(false)}
                className="rounded-lg px-3 py-2 text-sm text-texto-suave hover:bg-superficie-2"
              >
                <span aria-hidden className="mr-1.5">
                  {c.icono}
                </span>
                {c.nombre}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/planes" onClick={() => setMenuAbierto(false)} className="boton-secundario">
              Precios
            </Link>
            <Link href="/tiendas" onClick={() => setMenuAbierto(false)} className="boton-secundario">
              Para tiendas
            </Link>
            <Link href="/billetera" onClick={() => setMenuAbierto(false)} className="boton-secundario col-span-2">
              💵 Billetera QR en dólares
            </Link>
            <Link href="/app" onClick={() => setMenuAbierto(false)} className="boton-secundario col-span-2">
              📲 Descargá la app
            </Link>
          </div>
          <div className="mt-2 flex gap-2">
            <Link href="/mis-anuncios" onClick={() => setMenuAbierto(false)} className="boton-secundario flex-1">
              Mis anuncios
            </Link>
            <Link href="/publicar" onClick={() => setMenuAbierto(false)} className="boton-primario flex-1">
              Publicar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
