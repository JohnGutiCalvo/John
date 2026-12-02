"use client";

import { useEffect, useState } from "react";

/** Evento que Chrome/Android dispara cuando la app se puede instalar. */
export type EventoInstalar = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let eventoGuardado: EventoInstalar | null = null;
const oyentes = new Set<() => void>();

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    eventoGuardado = e as EventoInstalar;
    oyentes.forEach((f) => f());
  });
  window.addEventListener("appinstalled", () => {
    eventoGuardado = null;
    oyentes.forEach((f) => f());
  });
}

export type Plataforma = "ios" | "android" | "escritorio";

export function useInstalacion() {
  const [, refrescar] = useState(0);
  const [estado, setEstado] = useState<{ instalada: boolean; plataforma: Plataforma; listo: boolean }>({
    instalada: false,
    plataforma: "escritorio",
    listo: false,
  });

  useEffect(() => {
    const f = () => refrescar((n) => n + 1);
    oyentes.add(f);
    const ua = navigator.userAgent;
    const ios = /iphone|ipad|ipod/i.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1);
    const android = /android/i.test(ua);
    const instalada =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- datos del navegador, solo existen en el cliente
    setEstado({ instalada, plataforma: ios ? "ios" : android ? "android" : "escritorio", listo: true });
    return () => {
      oyentes.delete(f);
    };
  }, []);

  async function instalar() {
    if (!eventoGuardado) return false;
    await eventoGuardado.prompt();
    const { outcome } = await eventoGuardado.userChoice;
    eventoGuardado = null;
    refrescar((n) => n + 1);
    return outcome === "accepted";
  }

  return { ...estado, puedeInstalar: eventoGuardado !== null, instalar };
}
