"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Indicador, PASOS } from "./Indicador";
import { PasoCategoria } from "./PasoCategoria";
import { PasoContacto } from "./PasoContacto";
import { PasoDetalles } from "./PasoDetalles";
import { PasoFotos } from "./PasoFotos";
import { PasoPlan } from "./PasoPlan";
import { borrarBorrador, guardarBorrador, leerBorrador, recordarAnuncio } from "@/lib/almacenamiento";
import { erroresDelPaso, validarAnuncio, type Errores } from "@/lib/validacion";
import { maxFotos } from "@/lib/planes";
import type { Contacto, NuevoAnuncio, PlanId } from "@/lib/types";

const INICIAL: Partial<NuevoAnuncio> = {
  plan: "gratis",
  fotos: [],
  aceptaOfertas: false,
  contacto: { nombre: "", whatsapp: "", estado: "", ciudad: "" },
};

const sinSuscripcion = () => () => {};

/**
 * El borrador vive en `localStorage`, que no existe durante el render del
 * servidor. Esperamos a estar en el navegador para montar el formulario y así
 * poder inicializarlo con el borrador sin provocar un desajuste de hidratación.
 */
export function AsistentePublicar() {
  const enCliente = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );

  if (!enCliente) {
    return <div className="tarjeta mt-8 h-[32rem] animate-pulse" aria-hidden />;
  }

  return <Formulario />;
}

function Formulario() {
  const router = useRouter();
  const [paso, setPaso] = useState(0);
  const [datos, setDatos] = useState<Partial<NuevoAnuncio>>(() => ({
    ...INICIAL,
    ...(leerBorrador() ?? {}),
  }));
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);
  const [falloEnvio, setFalloEnvio] = useState<string | null>(null);
  const encabezado = useRef<HTMLDivElement>(null);

  // Persiste el avance para que recargar la página no borre lo escrito.
  useEffect(() => {
    guardarBorrador(datos);
  }, [datos]);

  function actualizar(cambios: Partial<NuevoAnuncio>) {
    setDatos((previos) => ({ ...previos, ...cambios }));
  }

  function actualizarContacto(cambios: Partial<Contacto>) {
    setDatos((previos) => ({
      ...previos,
      contacto: { ...(previos.contacto ?? INICIAL.contacto!), ...cambios } as Contacto,
    }));
  }

  function irA(destino: number) {
    setPaso(destino);
    setErrores({});
    encabezado.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function siguiente() {
    const delPaso = erroresDelPaso(validarAnuncio(datos), paso);
    if (Object.keys(delPaso).length > 0) {
      setErrores(delPaso);
      return;
    }
    irA(Math.min(paso + 1, PASOS.length - 1));
  }

  async function publicar() {
    const todos = validarAnuncio(datos);
    if (Object.keys(todos).length > 0) {
      // Devuelve al primer paso que tenga algo pendiente.
      const primerPaso = PASOS.findIndex((_, i) => Object.keys(erroresDelPaso(todos, i)).length > 0);
      setErrores(todos);
      irA(primerPaso === -1 ? paso : primerPaso);
      setErrores(erroresDelPaso(todos, primerPaso === -1 ? paso : primerPaso));
      return;
    }

    setEnviando(true);
    setFalloEnvio(null);
    try {
      const respuesta = await fetch("/api/anuncios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...datos,
          // El plan manda sobre cuántas fotos se publican.
          fotos: (datos.fotos ?? []).slice(0, maxFotos((datos.plan ?? "gratis") as PlanId)),
        }),
      });

      const cuerpo = (await respuesta.json()) as {
        id?: string;
        slug?: string;
        ownerToken?: string;
        errores?: Errores;
        error?: string;
      };

      if (respuesta.status === 422 && cuerpo.errores) {
        setErrores(cuerpo.errores);
        setFalloEnvio("Revisa los datos marcados y vuelve a intentar.");
        return;
      }
      if (!respuesta.ok || !cuerpo.id || !cuerpo.slug || !cuerpo.ownerToken) {
        throw new Error(cuerpo.error ?? "No pudimos publicar tu anuncio.");
      }

      recordarAnuncio({
        id: cuerpo.id,
        slug: cuerpo.slug,
        titulo: datos.titulo ?? "",
        ownerToken: cuerpo.ownerToken,
        creadoEn: new Date().toISOString(),
      });
      borrarBorrador();
      router.push(`/publicar/exito?anuncio=${cuerpo.slug}`);
    } catch (error) {
      setFalloEnvio(error instanceof Error ? error.message : "No pudimos publicar tu anuncio.");
    } finally {
      setEnviando(false);
    }
  }

  const esUltimo = paso === PASOS.length - 1;

  return (
    <div ref={encabezado} className="scroll-mt-28">
      <Indicador paso={paso} />

      <div className="tarjeta mt-8 p-6 sm:p-8">
        {paso === 0 && (
          <PasoCategoria
            categoria={datos.categoria}
            subcategoria={datos.subcategoria}
            errores={errores}
            alCambiar={actualizar}
          />
        )}
        {paso === 1 && <PasoDetalles datos={datos} errores={errores} alCambiar={actualizar} />}
        {paso === 2 && (
          <PasoFotos
            fotos={datos.fotos ?? []}
            plan={(datos.plan ?? "gratis") as PlanId}
            errores={errores}
            alCambiar={(fotos) => actualizar({ fotos })}
          />
        )}
        {paso === 3 && (
          <PasoContacto
            contacto={datos.contacto ?? {}}
            errores={errores}
            alCambiar={actualizarContacto}
          />
        )}
        {paso === 4 && <PasoPlan datos={datos} alCambiar={(plan) => actualizar({ plan })} />}

        {falloEnvio && (
          <p className="error mt-6" role="alert">
            <span aria-hidden>⚠</span>
            {falloEnvio}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-borde pt-6">
          <button
            type="button"
            onClick={() => irA(Math.max(paso - 1, 0))}
            disabled={paso === 0 || enviando}
            className="boton-secundario"
          >
            Atrás
          </button>

          {esUltimo ? (
            <button type="button" onClick={publicar} disabled={enviando} className="boton-primario px-8">
              {enviando ? "Publicando…" : "Publicar anuncio"}
            </button>
          ) : (
            <button type="button" onClick={siguiente} className="boton-primario px-8">
              Continuar
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-texto-suave">
        Guardamos tu avance en este navegador. Puedes cerrar y continuar más tarde.
      </p>
    </div>
  );
}
