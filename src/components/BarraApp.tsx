"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Pestana = { href: string; texto: string; icono: React.ReactNode; activa: (ruta: string) => boolean };

const trazo = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PESTANAS: Pestana[] = [
  {
    href: "/",
    texto: "Inicio",
    activa: (r) => r === "/",
    icono: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
        <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
      </svg>
    ),
  },
  {
    href: "/anuncios",
    texto: "Explorar",
    activa: (r) => r.startsWith("/anuncios") || r.startsWith("/comprar"),
    icono: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
  {
    href: "/publicar",
    texto: "Publicar",
    activa: (r) => r.startsWith("/publicar"),
    icono: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...trazo} strokeWidth={2.5}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    href: "/mis-anuncios",
    texto: "Mis anuncios",
    activa: (r) => r.startsWith("/mis-anuncios"),
    icono: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    href: "/billetera",
    texto: "Billetera",
    activa: (r) => r.startsWith("/billetera") || r.startsWith("/pagar"),
    icono: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...trazo}>
        <path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-4a2 2 0 0 0 0 4h4v2a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6" />
      </svg>
    ),
  },
];

/** Barra de pestañas inferior, como en una app nativa. Solo en pantallas chicas. */
export function BarraApp() {
  const ruta = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-borde bg-superficie/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {PESTANAS.map((p) => {
          const activa = p.activa(ruta);
          const central = p.href === "/publicar";
          return (
            <li key={p.href}>
              <Link
                href={p.href}
                aria-current={activa ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                  activa ? "text-marca-700 dark:text-marca-400" : "text-texto-suave"
                }`}
              >
                {central ? (
                  <span className="-mt-5 grid h-12 w-12 place-items-center rounded-full bg-marca-600 text-white shadow-lg shadow-marca-600/30">
                    {p.icono}
                  </span>
                ) : (
                  p.icono
                )}
                {p.texto}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
