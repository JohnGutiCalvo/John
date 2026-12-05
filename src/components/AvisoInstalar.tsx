"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useInstalacion } from "@/lib/instalar";

const CLAVE = "dolarshop-aviso-app-cerrado";

/** Tarjeta que invita a instalar la app en el celular. Se puede cerrar y no vuelve a aparecer. */
export function AvisoInstalar() {
  const ruta = usePathname();
  const { listo, instalada, plataforma, puedeInstalar, instalar } = useInstalacion();
  const [cerrado, setCerrado] = useState(true);

  useEffect(() => {
    let valor = false;
    try {
      valor = localStorage.getItem(CLAVE) === "1";
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preferencia guardada en este navegador
    setCerrado(valor);
  }, []);

  function cerrar() {
    setCerrado(true);
    try {
      localStorage.setItem(CLAVE, "1");
    } catch {}
  }

  const movil = plataforma !== "escritorio";
  if (!listo || instalada || cerrado || !movil || ruta.startsWith("/publicar") || ruta.startsWith("/anuncios/") || ruta.startsWith("/comprar") || ruta === "/app" || ruta.startsWith("/billetera/") || ruta.startsWith("/pagar")) return null;
  if (plataforma === "android" && !puedeInstalar) return null;

  return (
    <div className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 sm:hidden">
      <div className="tarjeta flex items-center gap-3 p-3 shadow-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/iconos/icono-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-texto">Instalá la app de DolarShop</p>
          <p className="text-xs text-texto-suave">Gratis, sin pasar por la tienda de apps.</p>
        </div>
        {plataforma === "android" ? (
          <button type="button" className="boton-primario px-4 py-2 text-sm" onClick={() => instalar().then((ok) => ok && cerrar())}>
            Instalar
          </button>
        ) : (
          <Link href="/app" className="boton-primario px-4 py-2 text-sm">
            Cómo
          </Link>
        )}
        <button type="button" onClick={cerrar} aria-label="Cerrar aviso" className="p-1 text-texto-suave">
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
