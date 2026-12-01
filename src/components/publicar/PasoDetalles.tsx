"use client";

import { Campo } from "./Campo";
import { CONDICIONES, precioArs, TASA_ARS } from "@/lib/format";
import { LIMITES, type Errores } from "@/lib/validacion";
import type { Condicion, NuevoAnuncio } from "@/lib/types";

export function PasoDetalles({
  datos,
  errores,
  alCambiar,
}: {
  datos: Partial<NuevoAnuncio>;
  errores: Errores;
  alCambiar: (cambios: Partial<NuevoAnuncio>) => void;
}) {
  const titulo = datos.titulo ?? "";
  const descripcion = datos.descripcion ?? "";
  const precio = Number(datos.precioUsd);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-texto">Contanos qué estás vendiendo</h2>
        <p className="mt-1 text-sm text-texto-suave">
          Un título claro y una descripción honesta ahorran mensajes innecesarios.
        </p>
      </div>

      <Campo
        id="titulo"
        etiqueta="Título del anuncio"
        requerido
        error={errores.titulo}
        ayuda={`${titulo.length}/${LIMITES.tituloMax} · Ej: “Toyota Corolla 2019 XEI, único dueño”`}
      >
        <input
          id="titulo"
          type="text"
          value={titulo}
          maxLength={LIMITES.tituloMax}
          onChange={(e) => alCambiar({ titulo: e.target.value })}
          placeholder="¿Qué estás vendiendo?"
          className={`campo ${errores.titulo ? "campo-error" : ""}`}
        />
      </Campo>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo
          id="precio"
          etiqueta="Precio en dólares"
          requerido
          error={errores.precioUsd}
          ayuda={
            Number.isFinite(precio) && precio > 0
              ? `≈ $ ${precioArs(precio)} a una referencia de $ ${TASA_ARS.toLocaleString("es-AR")} por dólar`
              : "Escribí 0 si preferís acordar el precio por privado."
          }
        >
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-texto-suave">
              $
            </span>
            <input
              id="precio"
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              value={datos.precioUsd ?? ""}
              onChange={(e) =>
                alCambiar({ precioUsd: e.target.value === "" ? undefined : Number(e.target.value) })
              }
              placeholder="0"
              className={`campo pl-8 ${errores.precioUsd ? "campo-error" : ""}`}
            />
          </div>
        </Campo>

        <Campo id="condicion" etiqueta="Condición" requerido error={errores.condicion}>
          <select
            id="condicion"
            value={datos.condicion ?? ""}
            onChange={(e) => alCambiar({ condicion: e.target.value as Condicion })}
            className={`campo ${errores.condicion ? "campo-error" : ""}`}
          >
            <option value="">Elegí…</option>
            {CONDICIONES.map((c) => (
              <option key={c.valor} value={c.valor}>
                {c.etiqueta}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-borde p-4 transition hover:bg-superficie-2">
        <input
          type="checkbox"
          checked={datos.aceptaOfertas ?? false}
          onChange={(e) => alCambiar({ aceptaOfertas: e.target.checked })}
          className="mt-0.5 h-4 w-4 accent-emerald-600"
        />
        <span>
          <span className="block text-sm font-medium text-texto">Acepto ofertas</span>
          <span className="block text-xs text-texto-suave">
            Mostramos una etiqueta que invita a negociar. Suele traer más mensajes.
          </span>
        </span>
      </label>

      <Campo
        id="descripcion"
        etiqueta="Descripción"
        requerido
        error={errores.descripcion}
        ayuda={`${descripcion.length}/${LIMITES.descripcionMax} · Incluí estado, tiempo de uso, accesorios y motivo de venta.`}
      >
        <textarea
          id="descripcion"
          rows={7}
          value={descripcion}
          maxLength={LIMITES.descripcionMax}
          onChange={(e) => alCambiar({ descripcion: e.target.value })}
          placeholder="Describí el artículo con detalle: características, estado real, qué incluye…"
          className={`campo resize-y ${errores.descripcion ? "campo-error" : ""}`}
        />
      </Campo>
    </div>
  );
}
