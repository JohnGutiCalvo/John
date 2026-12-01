"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { misAnuncios, olvidarAnuncio, type AnuncioPropio } from "@/lib/almacenamiento";
import { fechaCorta, precioUsd } from "@/lib/format";
import { getPlan } from "@/lib/planes";
import type { AnuncioPublico, EstadoAnuncio } from "@/lib/types";

interface Fila {
  guardado: AnuncioPropio;
  anuncio: AnuncioPublico | null;
}

const ETIQUETA_ESTADO: Record<EstadoAnuncio, string> = {
  activo: "Activo",
  pausado: "Pausado",
  vendido: "Vendido",
};

/** Cruza los anuncios guardados en el navegador con su estado real en el servidor. */
async function cargarFilas(): Promise<Fila[]> {
  const guardados = misAnuncios();
  return Promise.all(
    guardados.map(async (guardado) => {
      try {
        const respuesta = await fetch(`/api/anuncios/${guardado.id}`, { cache: "no-store" });
        return {
          guardado,
          anuncio: respuesta.ok ? ((await respuesta.json()) as AnuncioPublico) : null,
        };
      } catch {
        return { guardado, anuncio: null };
      }
    }),
  );
}

export function MisAnunciosPanel() {
  const [filas, setFilas] = useState<Fila[] | null>(null);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let vigente = true;
    cargarFilas().then((resultado) => {
      if (vigente) setFilas(resultado);
    });
    return () => {
      // Evita pisar el estado si el componente se desmonta a mitad de la carga.
      vigente = false;
    };
  }, [revision]);

  const recargar = () => setRevision((n) => n + 1);

  async function cambiarEstado(fila: Fila, estado: EstadoAnuncio) {
    setOcupado(fila.guardado.id);
    try {
      await fetch(`/api/anuncios/${fila.guardado.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ownerToken: fila.guardado.ownerToken, estado }),
      });
      recargar();
    } finally {
      setOcupado(null);
    }
  }

  async function eliminar(fila: Fila) {
    if (!window.confirm(`¿Eliminar “${fila.guardado.titulo}”? Esta acción no se puede deshacer.`)) {
      return;
    }
    setOcupado(fila.guardado.id);
    try {
      await fetch(
        `/api/anuncios/${fila.guardado.id}?ownerToken=${encodeURIComponent(fila.guardado.ownerToken)}`,
        { method: "DELETE" },
      );
      olvidarAnuncio(fila.guardado.id);
      recargar();
    } finally {
      setOcupado(null);
    }
  }

  if (filas === null) {
    return <p className="text-sm text-texto-suave">Cargando tus anuncios…</p>;
  }

  if (filas.length === 0) {
    return (
      <div className="tarjeta flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span aria-hidden className="text-5xl">
          📭
        </span>
        <h2 className="text-lg font-semibold text-texto">Todavía no publicaste nada</h2>
        <p className="max-w-sm text-sm text-texto-suave">
          Los anuncios que publiques desde este navegador van a aparecer acá para que
          puedas pausarlos, marcarlos como vendidos o eliminarlos.
        </p>
        <Link href="/publicar" className="boton-primario">
          Publicar mi primer anuncio
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {filas.map((fila) => {
        const { guardado, anuncio } = fila;
        const trabajando = ocupado === guardado.id;

        return (
          <li key={guardado.id} className="tarjeta flex flex-wrap items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={anuncio?.fotos[0] ?? "/muestras/sin-foto.svg"}
              alt=""
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
            />

            <div className="min-w-50 flex-1">
              <p className="font-semibold text-texto">{anuncio?.titulo ?? guardado.titulo}</p>
              {anuncio ? (
                <>
                  <p className="font-bold text-marca-600">{precioUsd(anuncio.precioUsd)}</p>
                  <p className="mt-0.5 text-xs text-texto-suave">
                    {ETIQUETA_ESTADO[anuncio.estado]} · plan {getPlan(anuncio.plan).nombre} ·{" "}
                    {anuncio.vistas} visitas · vence el {fechaCorta(anuncio.expiraEn)}
                  </p>
                </>
              ) : (
                <p className="mt-1 text-xs text-texto-suave">
                  Este anuncio ya no está disponible en el servidor.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {anuncio && (
                <Link href={`/anuncios/${anuncio.slug}`} className="boton-secundario">
                  Ver
                </Link>
              )}
              {anuncio && anuncio.estado === "activo" && (
                <>
                  <button
                    type="button"
                    onClick={() => cambiarEstado(fila, "pausado")}
                    disabled={trabajando}
                    className="boton-secundario"
                  >
                    Pausar
                  </button>
                  <button
                    type="button"
                    onClick={() => cambiarEstado(fila, "vendido")}
                    disabled={trabajando}
                    className="boton-secundario"
                  >
                    Marcar vendido
                  </button>
                </>
              )}
              {anuncio && anuncio.estado !== "activo" && (
                <button
                  type="button"
                  onClick={() => cambiarEstado(fila, "activo")}
                  disabled={trabajando}
                  className="boton-secundario"
                >
                  Reactivar
                </button>
              )}
              <button
                type="button"
                onClick={() => eliminar(fila)}
                disabled={trabajando}
                className="boton-fantasma text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
              >
                Eliminar
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
