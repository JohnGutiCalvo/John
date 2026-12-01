"use client";

import { maxFotos, PLANES } from "@/lib/planes";
import { etiquetaCondicion, precioUsd } from "@/lib/format";
import { nombreCategoria, nombreSubcategoria } from "@/lib/categorias";
import type { NuevoAnuncio, PlanId } from "@/lib/types";

export function PasoPlan({
  datos,
  alCambiar,
}: {
  datos: Partial<NuevoAnuncio>;
  alCambiar: (plan: PlanId) => void;
}) {
  const seleccionado = datos.plan ?? "gratis";
  const fotos = datos.fotos ?? [];

  return (
    <div>
      <h2 className="text-xl font-bold text-texto">Destacá tu anuncio (opcional)</h2>
      <p className="mt-1 text-sm text-texto-suave">
        Publicar y vender sigue igual. Destacar solo sube tu anuncio en las búsquedas y la portada.
      </p>

      <div role="radiogroup" aria-label="Plan de publicación" className="mt-6 space-y-3">
        {PLANES.map((plan) => {
          const activo = seleccionado === plan.id;
          const excedeFotos = fotos.length > maxFotos(plan.id);

          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => alCambiar(plan.id)}
              className={`w-full rounded-2xl border p-5 text-left transition ${
                activo
                  ? "border-marca-500 bg-marca-50 ring-2 ring-marca-500/40 dark:bg-marca-900/25"
                  : "border-borde bg-superficie hover:border-marca-300"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="flex items-center gap-2">
                  <span className="font-bold text-texto">{plan.nombre}</span>
                  {plan.recomendado && (
                    <span className="insignia bg-marca-600 text-white">Más elegido</span>
                  )}
                </span>
                <span className="text-2xl font-extrabold text-texto">
                  {plan.precioUsd === 0 ? "Gratis" : precioUsd(plan.precioUsd)}
                </span>
              </div>

              <p className="mt-1 text-sm text-texto-suave">{plan.resumen}</p>

              <ul className="mt-3 grid gap-1.5 text-sm text-texto-suave sm:grid-cols-2">
                {plan.beneficios.map((beneficio) => (
                  <li key={beneficio} className="flex gap-2">
                    <span aria-hidden className="text-marca-600">
                      ✓
                    </span>
                    {beneficio}
                  </li>
                ))}
              </ul>

              {excedeFotos && (
                <p className="mt-3 text-xs font-medium text-amber-600">
                  Con este plan solo se publicarían las primeras {maxFotos(plan.id)} fotos de las{" "}
                  {fotos.length} que subiste.
                </p>
              )}
            </button>
          );
        })}
      </div>

      <section className="tarjeta mt-8 p-6">
        <h3 className="font-bold text-texto">Revisá antes de publicar</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <Fila termino="Título" valor={datos.titulo} />
          <Fila
            termino="Categoría"
            valor={
              datos.categoria
                ? [nombreCategoria(datos.categoria), nombreSubcategoria(datos.categoria, datos.subcategoria)]
                    .filter(Boolean)
                    .join(" · ")
                : undefined
            }
          />
          <Fila
            termino="Precio"
            valor={
              typeof datos.precioUsd === "number"
                ? `${precioUsd(datos.precioUsd)}${datos.aceptaOfertas ? " · acepta ofertas" : ""}`
                : undefined
            }
          />
          <Fila termino="Condición" valor={datos.condicion && etiquetaCondicion(datos.condicion)} />
          <Fila termino="Fotos" valor={`${fotos.length}`} />
          <Fila
            termino="Ubicación"
            valor={
              datos.contacto?.ciudad
                ? `${datos.contacto.ciudad}, ${datos.contacto.estado}`
                : undefined
            }
          />
          <Fila termino="WhatsApp" valor={datos.contacto?.whatsapp} />
        </dl>
      </section>
    </div>
  );
}

function Fila({ termino, valor }: { termino: string; valor?: string }) {
  return (
    <div className="flex gap-4 border-b border-borde pb-3 last:border-0 last:pb-0">
      <dt className="w-28 shrink-0 text-texto-suave">{termino}</dt>
      <dd className="min-w-0 flex-1 break-words font-medium text-texto">
        {valor || <span className="text-texto-suave">—</span>}
      </dd>
    </div>
  );
}
