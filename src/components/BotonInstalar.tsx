"use client";

import { useState } from "react";
import { useInstalacion } from "@/lib/instalar";

export function BotonInstalar() {
  const { listo, instalada, plataforma, puedeInstalar, instalar } = useInstalacion();
  const [listoInstalado, setListoInstalado] = useState(false);

  if (!listo) return <div className="h-12" />;
  if (instalada || listoInstalado)
    return <p className="insignia bg-marca-100 text-marca-800 dark:bg-marca-900/50 dark:text-marca-200">Ya tenés la app instalada ✓</p>;
  if (puedeInstalar)
    return (
      <button type="button" className="boton-primario px-8 py-3 text-base" onClick={() => instalar().then(setListoInstalado)}>
        Instalar DolarShop
      </button>
    );
  return (
    <p className="text-sm text-texto-suave">
      {plataforma === "ios"
        ? "Seguí los pasos de iPhone de acá abajo."
        : plataforma === "android"
          ? "Seguí los pasos de Android de acá abajo."
          : "Abrí dolarshop.com.ar desde tu celular y seguí estos pasos."}
    </p>
  );
}
