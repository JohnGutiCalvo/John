"use client";

import { useCallback, useEffect, useState } from "react";
import type { BilleteraPrivada } from "@/lib/billetera-tipos";
import {
  billeteraApi,
  ErrorApi,
  guardarCredenciales,
  leerCredenciales,
  olvidarCredenciales,
  type Credenciales,
} from "@/lib/billetera-cliente";

type Estado =
  | { fase: "cargando" }
  | { fase: "sin-billetera" }
  | { fase: "lista"; auth: Credenciales; billetera: BilleteraPrivada }
  | { fase: "error"; mensaje: string };

/** Carga la billetera de este navegador y expone cómo crearla o refrescarla. */
export function useBilletera() {
  const [estado, setEstado] = useState<Estado>({ fase: "cargando" });

  const refrescar = useCallback(async () => {
    const auth = leerCredenciales();
    if (!auth) {
      setEstado({ fase: "sin-billetera" });
      return;
    }
    try {
      setEstado({ fase: "lista", auth, billetera: await billeteraApi.obtener(auth) });
    } catch (error) {
      if (error instanceof ErrorApi && error.status === 401) {
        // Las credenciales ya no sirven (p. ej. se reinició la base de la demo).
        olvidarCredenciales();
        setEstado({ fase: "sin-billetera" });
      } else {
        setEstado({ fase: "error", mensaje: (error as Error).message });
      }
    }
  }, []);

  useEffect(() => {
    // Lee localStorage al montar: no existe durante el render del servidor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refrescar();
  }, [refrescar]);

  const crear = useCallback(async (nombre: string) => {
    const { billetera, token } = await billeteraApi.crear(nombre);
    const auth = { id: billetera.id, token };
    guardarCredenciales(auth);
    setEstado({ fase: "lista", auth, billetera });
  }, []);

  const actualizar = useCallback((billetera: BilleteraPrivada) => {
    setEstado((e) => (e.fase === "lista" ? { ...e, billetera } : e));
  }, []);

  return { estado, refrescar, crear, actualizar };
}
