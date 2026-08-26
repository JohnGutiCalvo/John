"use client";

import { CATEGORIAS, getCategoria } from "@/lib/categorias";
import type { Errores } from "@/lib/validacion";

export function PasoCategoria({
  categoria,
  subcategoria,
  errores,
  alCambiar,
}: {
  categoria?: string;
  subcategoria?: string;
  errores: Errores;
  alCambiar: (cambios: { categoria?: string; subcategoria?: string }) => void;
}) {
  const subcategorias = getCategoria(categoria)?.subcategorias ?? [];

  return (
    <div>
      <h2 className="text-xl font-bold text-texto">¿En qué categoría va tu anuncio?</h2>
      <p className="mt-1 text-sm text-texto-suave">
        Elegir bien la categoría es lo que hace que la gente correcta te encuentre.
      </p>

      <div
        role="radiogroup"
        aria-label="Categoría"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        {CATEGORIAS.map((item) => {
          const activo = categoria === item.slug;
          return (
            <button
              key={item.slug}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => alCambiar({ categoria: item.slug, subcategoria: undefined })}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-5 text-center transition ${
                activo
                  ? "border-marca-500 bg-marca-50 ring-2 ring-marca-500/40 dark:bg-marca-900/30"
                  : "border-borde bg-superficie hover:border-marca-300 hover:bg-superficie-2"
              }`}
            >
              <span aria-hidden className="text-3xl">
                {item.icono}
              </span>
              <span className="text-sm font-semibold text-texto">{item.nombre}</span>
            </button>
          );
        })}
      </div>

      {errores.categoria && (
        <p className="error" role="alert">
          <span aria-hidden>⚠</span>
          {errores.categoria}
        </p>
      )}

      {subcategorias.length > 0 && (
        <div className="mt-8">
          <h3 className="font-semibold text-texto">Afina un poco más</h3>
          <p className="mt-1 text-sm text-texto-suave">Opcional, pero mejora tus resultados.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {subcategorias.map((sub) => {
              const activo = subcategoria === sub.slug;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => alCambiar({ subcategoria: activo ? undefined : sub.slug })}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    activo
                      ? "border-marca-500 bg-marca-600 font-semibold text-white"
                      : "border-borde bg-superficie text-texto-suave hover:border-marca-300 hover:text-texto"
                  }`}
                >
                  {sub.nombre}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
