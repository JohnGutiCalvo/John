import type { IconoServicio as Tipo } from "@/lib/servicios";

// Iconos de línea sencillos para cada servicio.
const trazos: Record<Tipo, React.ReactNode> = {
  brackets: (
    <>
      <path d="M4 12h16" />
      <rect x="5" y="9" width="4" height="6" rx="1" />
      <rect x="15" y="9" width="4" height="6" rx="1" />
      <rect x="10" y="9.5" width="4" height="5" rx="1" />
    </>
  ),
  alineador: (
    <>
      <path d="M4 10c0-2 1.5-3 4-3h8c2.5 0 4 1 4 3v1c0 4-3.6 6-8 6s-8-2-8-6v-1Z" />
      <path d="M8 7v3M12 7v3M16 7v3" opacity=".5" />
    </>
  ),
  nino: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M10.5 8.5c.4.5.9.7 1.5.7s1.1-.2 1.5-.7" />
    </>
  ),
  revision: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
    </>
  ),
  limpieza: (
    <>
      <path d="M5 19 15 9" />
      <rect x="14" y="4" width="6" height="5" rx="1" transform="rotate(45 17 6.5)" />
      <path d="M6 6v2M5 7h2M18 15v2M17 16h2" />
    </>
  ),
  empaste: (
    <>
      <path d="M8 4c-2.5 0-4 2-4 4.5 0 2.2.9 3.6 1.5 5.5.6 2 .8 6 2.5 6 1.5 0 1.6-3.2 2.3-4.8.3-.8.8-1.2 1.7-1.2s1.4.4 1.7 1.2c.7 1.6.8 4.8 2.3 4.8 1.7 0 1.9-4 2.5-6 .6-1.9 1.5-3.3 1.5-5.5C20 6 18.5 4 16 4c-1.8 0-2.6 1-4 1S9.8 4 8 4Z" />
      <circle cx="12" cy="9" r="1.6" />
    </>
  ),
  endodoncia: (
    <>
      <path d="M8 4c-2.5 0-4 2-4 4.5 0 2.2.9 3.6 1.5 5.5.6 2 .8 6 2.5 6 1.5 0 1.6-3.2 2.3-4.8.3-.8.8-1.2 1.7-1.2s1.4.4 1.7 1.2c.7 1.6.8 4.8 2.3 4.8 1.7 0 1.9-4 2.5-6 .6-1.9 1.5-3.3 1.5-5.5C20 6 18.5 4 16 4c-1.8 0-2.6 1-4 1S9.8 4 8 4Z" />
      <path d="M9.5 8v8M14.5 8v8" opacity=".6" />
    </>
  ),
  encia: (
    <>
      <path d="M3 9c3 2 6 2 9 0s6-2 9 0" />
      <path d="M6 10.5V17a1.5 1.5 0 0 0 3 0v-6M10.5 10v7a1.5 1.5 0 0 0 3 0v-7M15 11v6a1.5 1.5 0 0 0 3 0v-6.5" />
    </>
  ),
  blanqueamiento: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  carilla: (
    <>
      <path d="M7 4h10c1.5 0 2 1 2 2.5V12c0 5-3 8-7 8s-7-3-7-8V6.5C5 5 5.5 4 7 4Z" />
      <path d="M8.5 6.5h7" opacity=".6" />
    </>
  ),
  implante: (
    <>
      <path d="M7 3h10c1 0 1.5.7 1.5 1.8 0 2.6-2.6 4.2-6.5 4.2S5.5 7.4 5.5 4.8C5.5 3.7 6 3 7 3Z" />
      <path d="M9.5 9v2h5V9M10 11l-.5 2h5l-.5-2M9.5 13l.5 2h4l.5-2M10 15l1 5h2l1-5" />
    </>
  ),
  protesis: (
    <>
      <path d="M4 9c0-2.5 3.6-4 8-4s8 1.5 8 4v2c0 3.5-3.6 6-8 6s-8-2.5-8-6V9Z" />
      <path d="M8 6v6M12 5v7M16 6v6" opacity=".55" />
    </>
  ),
  urgencia: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5l3 2" />
    </>
  ),
  noche: (
    <>
      <path d="M15.5 3.5a7 7 0 1 0 5 11.5A7.5 7.5 0 0 1 15.5 3.5Z" />
      <path d="M6 19.5h8M7.5 17v2.5M10 17v2.5M12.5 17v2.5" opacity=".6" />
    </>
  ),
  ferula: (
    <>
      <path d="M4 8c0 6 3.6 10 8 10s8-4 8-10" />
      <path d="M7 8c0 4 2.2 7 5 7s5-3 5-7" />
    </>
  ),
};

export function IconoServicio({
  icono,
  className = "h-6 w-6",
}: {
  icono: Tipo;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {trazos[icono]}
    </svg>
  );
}
