import Link from "next/link";

export function Contenedor({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Etiqueta({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primario">{children}</p>
  );
}

export function TituloSeccion({
  etiqueta,
  titulo,
  texto,
  centrado = false,
}: {
  etiqueta: string;
  titulo: string;
  texto?: string;
  centrado?: boolean;
}) {
  return (
    <div className={centrado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Etiqueta>{etiqueta}</Etiqueta>
      <h2 className="mt-3 text-4xl font-semibold leading-tight text-texto sm:text-5xl">{titulo}</h2>
      {texto && <p className="mt-4 text-lg leading-relaxed text-texto-suave">{texto}</p>}
    </div>
  );
}

export function Boton({
  href,
  children,
  variante = "primario",
}: {
  href: string;
  children: React.ReactNode;
  variante?: "primario" | "secundario";
}) {
  const estilos =
    variante === "primario"
      ? "bg-primario text-white hover:bg-primario-oscuro shadow-sm"
      : "border border-borde bg-superficie text-texto hover:border-primario";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${estilos}`}
    >
      {children}
    </Link>
  );
}

export function Pendiente({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-acento/15 px-1.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-acento">
      {children}
    </span>
  );
}

// Hueco reservado para fotografías reales de la clínica / doctora.
export function HuecoFoto({ texto, className = "" }: { texto: string; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primario-suave via-fondo-alt to-primario-suave ${className}`}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-acento/20" />
      <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-primario/15" />
      <div className="relative flex flex-col items-center gap-2 text-texto-suave">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <circle cx="12" cy="13" r="3.5" />
          <path d="M8 6l1.5-2h5L16 6" />
        </svg>
        <span className="text-xs font-medium uppercase tracking-widest">{texto}</span>
      </div>
    </div>
  );
}
