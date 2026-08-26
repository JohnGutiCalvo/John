"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIAS } from "@/lib/categorias";

export function BuscadorGlobal({ grande = false }: { grande?: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [categoria, setCategoria] = useState(params.get("categoria") ?? "");

  function buscar(evento: React.FormEvent) {
    evento.preventDefault();
    const destino = new URLSearchParams();
    if (q.trim()) destino.set("q", q.trim());
    if (categoria) destino.set("categoria", categoria);
    router.push(`/anuncios${destino.size ? `?${destino}` : ""}`);
  }

  return (
    <form
      onSubmit={buscar}
      role="search"
      className={`flex w-full items-stretch gap-2 ${grande ? "flex-col sm:flex-row" : ""}`}
    >
      <div className="relative flex-1">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-texto-suave"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          name="q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="¿Qué estás buscando?"
          aria-label="Buscar anuncios"
          className={`campo pl-10 ${grande ? "h-13 text-base" : "h-11"}`}
        />
      </div>

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        aria-label="Categoría"
        className={`campo ${grande ? "h-13 sm:w-52" : "hidden h-11 w-44 md:block"}`}
      >
        <option value="">Todas las categorías</option>
        {CATEGORIAS.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.nombre}
          </option>
        ))}
      </select>

      <button type="submit" className={`boton-primario ${grande ? "h-13 px-8 text-base" : "h-11"}`}>
        Buscar
      </button>
    </form>
  );
}
