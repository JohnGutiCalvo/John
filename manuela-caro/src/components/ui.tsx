import Link from "next/link";

export function Contenedor({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Etiqueta({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.58rem] font-normal uppercase tracking-[0.12em] text-primario sm:text-[0.7rem] sm:tracking-[0.32em]">
      <span className="h-px w-5 shrink-0 bg-acento sm:w-8" aria-hidden="true" />
      {children}
    </p>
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
    <div className={centrado ? "mx-auto flex max-w-2xl flex-col items-center text-center" : "max-w-2xl"}>
      <Etiqueta>{etiqueta}</Etiqueta>
      <h2 className="mt-4 text-4xl font-light leading-[1.1] text-texto sm:text-[3.4rem]">{titulo}</h2>
      {texto && <p className="mt-5 text-[1.05rem] leading-relaxed text-texto-suave">{texto}</p>}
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
      ? "bg-primario-oscuro text-white hover:bg-primario"
      : "border border-primario-oscuro/40 text-primario-oscuro hover:bg-primario-oscuro hover:text-white";
  const clases = `inline-flex items-center justify-center gap-2 rounded-none px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors ${estilos}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={clases}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={clases}>
      {children}
    </Link>
  );
}

export function Pendiente({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-acento/15 px-1.5 py-0.5 text-[0.7rem] font-medium uppercase tracking-wide text-acento">
      {children}
    </span>
  );
}

// Hueco reservado para fotografías reales de la clínica / doctora.
export function HuecoFoto({
  texto,
  className = "",
  arco = false,
}: {
  texto: string;
  className?: string;
  arco?: boolean;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-primario-suave via-fondo-alt to-primario-suave ${
        arco ? "rounded-t-full" : "rounded-sm"
      } ${className}`}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-acento/20" />
      <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-primario/15" />
      <div className="relative flex flex-col items-center gap-2 text-texto-suave">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <circle cx="12" cy="13" r="3.5" />
          <path d="M8 6l1.5-2h5L16 6" />
        </svg>
        <span className="text-[0.65rem] font-normal uppercase tracking-[0.3em]">{texto}</span>
      </div>
    </div>
  );
}
