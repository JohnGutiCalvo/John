"use client";

import { useRef, useState } from "react";
import { maxFotos } from "@/lib/planes";
import type { Errores } from "@/lib/validacion";
import type { PlanId } from "@/lib/types";

export function PasoFotos({
  fotos,
  plan,
  errores,
  alCambiar,
}: {
  fotos: string[];
  plan: PlanId;
  errores: Errores;
  alCambiar: (fotos: string[]) => void;
}) {
  const entrada = useRef<HTMLInputElement>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [fallo, setFallo] = useState<string | null>(null);
  const [arrastrando, setArrastrando] = useState(false);

  const limite = maxFotos(plan);
  const restantes = limite - fotos.length;

  async function subir(archivos: FileList | File[]) {
    const seleccion = Array.from(archivos).slice(0, restantes);
    if (seleccion.length === 0) return;

    setFallo(null);
    setSubiendo(true);
    try {
      const cuerpo = new FormData();
      for (const archivo of seleccion) cuerpo.append("fotos", archivo);

      const respuesta = await fetch("/api/subir", { method: "POST", body: cuerpo });
      const datos = (await respuesta.json()) as { rutas?: string[]; error?: string };

      if (!respuesta.ok) throw new Error(datos.error ?? "No pudimos subir las fotos.");
      alCambiar([...fotos, ...(datos.rutas ?? [])]);
    } catch (error) {
      setFallo(error instanceof Error ? error.message : "No pudimos subir las fotos.");
    } finally {
      setSubiendo(false);
      if (entrada.current) entrada.current.value = "";
    }
  }

  function mover(desde: number, hacia: number) {
    if (hacia < 0 || hacia >= fotos.length) return;
    const copia = [...fotos];
    const [movida] = copia.splice(desde, 1);
    copia.splice(hacia, 0, movida);
    alCambiar(copia);
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-texto">Agrega fotos reales</h2>
      <p className="mt-1 text-sm text-texto-suave">
        Los anuncios con más de tres fotos reciben cerca del doble de mensajes. La primera
        es la portada.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setArrastrando(true);
        }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={(e) => {
          e.preventDefault();
          setArrastrando(false);
          void subir(e.dataTransfer.files);
        }}
        className={`mt-6 rounded-2xl border-2 border-dashed p-8 text-center transition ${
          arrastrando ? "border-marca-500 bg-marca-50 dark:bg-marca-900/20" : "border-borde"
        } ${errores.fotos ? "border-rose-400" : ""}`}
      >
        <span aria-hidden className="text-4xl">
          📷
        </span>
        <p className="mt-3 text-sm font-medium text-texto">
          Arrastra tus fotos aquí o selecciónalas
        </p>
        <p className="mt-1 text-xs text-texto-suave">
          JPG, PNG o WebP · hasta 5 MB cada una · te quedan {Math.max(restantes, 0)} de {limite}
        </p>

        <input
          ref={entrada}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          multiple
          className="sr-only"
          onChange={(e) => e.target.files && void subir(e.target.files)}
        />
        <button
          type="button"
          onClick={() => entrada.current?.click()}
          disabled={subiendo || restantes <= 0}
          className="boton-secundario mt-4"
        >
          {subiendo ? "Subiendo…" : "Seleccionar fotos"}
        </button>
      </div>

      {fallo && (
        <p className="error" role="alert">
          <span aria-hidden>⚠</span>
          {fallo}
        </p>
      )}
      {errores.fotos && (
        <p className="error" role="alert">
          <span aria-hidden>⚠</span>
          {errores.fotos}
        </p>
      )}

      {fotos.length > 0 && (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {fotos.map((foto, i) => (
            <li key={foto} className="group relative overflow-hidden rounded-xl border border-borde">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={foto} alt={`Foto ${i + 1}`} className="aspect-square w-full object-cover" />

              {i === 0 && (
                <span className="insignia absolute left-2 top-2 bg-marca-600 text-white">Portada</span>
              )}

              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 p-1.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                <button
                  type="button"
                  onClick={() => mover(i, i - 1)}
                  disabled={i === 0}
                  aria-label={`Mover la foto ${i + 1} hacia la izquierda`}
                  className="rounded px-2 text-white disabled:opacity-30"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => alCambiar(fotos.filter((_, j) => j !== i))}
                  aria-label={`Eliminar la foto ${i + 1}`}
                  className="rounded px-2 text-white hover:text-rose-300"
                >
                  Eliminar
                </button>
                <button
                  type="button"
                  onClick={() => mover(i, i + 1)}
                  disabled={i === fotos.length - 1}
                  aria-label={`Mover la foto ${i + 1} hacia la derecha`}
                  className="rounded px-2 text-white disabled:opacity-30"
                >
                  ›
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
