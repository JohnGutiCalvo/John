"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIAS, getCategoria } from "@/lib/categorias";
import { ESTADOS } from "@/lib/ubicaciones";
import { CONDICIONES } from "@/lib/format";

/** Panel lateral de filtros. Cada cambio reescribe la URL, así los filtros se comparten. */
export function Filtros() {
  const router = useRouter();
  const params = useSearchParams();

  const categoria = params.get("categoria") ?? "";
  const subcategoria = params.get("subcategoria") ?? "";
  const subcategorias = getCategoria(categoria)?.subcategorias ?? [];

  function aplicar(cambios: Record<string, string | undefined>) {
    const siguientes = new URLSearchParams(params.toString());
    for (const [clave, valor] of Object.entries(cambios)) {
      if (valor) siguientes.set(clave, valor);
      else siguientes.delete(clave);
    }
    siguientes.delete("pagina");
    router.push(`/anuncios${siguientes.size ? `?${siguientes}` : ""}`);
  }

  const hayFiltros = ["categoria", "subcategoria", "condicion", "estadoGeo", "min", "max"].some(
    (clave) => params.get(clave),
  );

  return (
    <div className="tarjeta divide-y divide-borde">
      <div className="flex items-center justify-between p-4">
        <h2 className="font-semibold text-texto">Filtros</h2>
        {hayFiltros && (
          <button
            type="button"
            onClick={() => aplicar({ categoria: undefined, subcategoria: undefined, condicion: undefined, estadoGeo: undefined, min: undefined, max: undefined })}
            className="text-xs font-semibold text-marca-700 hover:underline"
          >
            Limpiar
          </button>
        )}
      </div>

      <div className="p-4">
        <label className="etiqueta" htmlFor="f-categoria">
          Categoría
        </label>
        <select
          id="f-categoria"
          className="campo"
          value={categoria}
          onChange={(e) => aplicar({ categoria: e.target.value || undefined, subcategoria: undefined })}
        >
          <option value="">Todas</option>
          {CATEGORIAS.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.nombre}
            </option>
          ))}
        </select>

        {subcategorias.length > 0 && (
          <div className="mt-3">
            <label className="etiqueta" htmlFor="f-subcategoria">
              Subcategoría
            </label>
            <select
              id="f-subcategoria"
              className="campo"
              value={subcategoria}
              onChange={(e) => aplicar({ subcategoria: e.target.value || undefined })}
            >
              <option value="">Todas</option>
              {subcategorias.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.nombre}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="p-4">
        <span className="etiqueta">Precio en dólares</span>
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const datos = new FormData(e.currentTarget);
            aplicar({
              min: String(datos.get("min") ?? "") || undefined,
              max: String(datos.get("max") ?? "") || undefined,
            });
          }}
        >
          <input
            name="min"
            type="number"
            min="0"
            placeholder="Mín."
            defaultValue={params.get("min") ?? ""}
            aria-label="Precio mínimo"
            className="campo"
          />
          <span aria-hidden className="text-texto-suave">
            –
          </span>
          <input
            name="max"
            type="number"
            min="0"
            placeholder="Máx."
            defaultValue={params.get("max") ?? ""}
            aria-label="Precio máximo"
            className="campo"
          />
          <button type="submit" className="boton-secundario px-3" aria-label="Aplicar rango de precio">
            OK
          </button>
        </form>
      </div>

      <div className="p-4">
        <span className="etiqueta">Condición</span>
        <div className="space-y-1.5">
          {CONDICIONES.map((c) => {
            const activo = params.get("condicion") === c.valor;
            return (
              <button
                key={c.valor}
                type="button"
                onClick={() => aplicar({ condicion: activo ? undefined : c.valor })}
                className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition ${
                  activo
                    ? "bg-marca-600 font-semibold text-white"
                    : "text-texto-suave hover:bg-superficie-2"
                }`}
              >
                {c.etiqueta}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4">
        <label className="etiqueta" htmlFor="f-estado">
          Provincia
        </label>
        <select
          id="f-estado"
          className="campo"
          value={params.get("estadoGeo") ?? ""}
          onChange={(e) => aplicar({ estadoGeo: e.target.value || undefined })}
        >
          <option value="">Todo el país</option>
          {ESTADOS.map((estado) => (
            <option key={estado} value={estado}>
              {estado}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function SelectorOrden() {
  const router = useRouter();
  const params = useSearchParams();

  return (
    <select
      aria-label="Ordenar resultados"
      className="campo h-11 w-auto"
      value={params.get("orden") ?? "recientes"}
      onChange={(e) => {
        const siguientes = new URLSearchParams(params.toString());
        siguientes.set("orden", e.target.value);
        siguientes.delete("pagina");
        router.push(`/anuncios?${siguientes}`);
      }}
    >
      <option value="recientes">Más recientes</option>
      <option value="precio-asc">Menor precio</option>
      <option value="precio-desc">Mayor precio</option>
      <option value="relevancia">Más relevantes</option>
    </select>
  );
}
