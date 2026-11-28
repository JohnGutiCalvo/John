// Propuesta de logo provisional (hasta recibir el logo definitivo).
// Un diente de línea fina con una curva de sonrisa, acompañado del nombre
// en tipografía serif.

type Props = {
  variante?: "horizontal" | "apilado" | "monograma";
  className?: string;
};

export function IconoDiente({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="var(--primario-suave)" />
      <circle cx="24" cy="24" r="23" fill="none" stroke="var(--acento)" strokeWidth=".8" />
      <path
        d="M16.5 12.5c-3.6 0-6 2.9-6 6.7 0 3.3 1.3 5.4 2.2 8.2.9 2.9 1.2 8.1 3.6 8.1 2.2 0 2.4-4.6 3.4-7 .6-1.4 1.4-2 2.8-2h3c1.4 0 2.2.6 2.8 2 1 2.4 1.2 7 3.4 7 2.4 0 2.7-5.2 3.6-8.1.9-2.8 2.2-4.9 2.2-8.2 0-3.8-2.4-6.7-6-6.7-2.6 0-3.8 1.4-6 1.4s-3.4-1.4-6-1.4Z"
        fill="none"
        stroke="var(--primario)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M19 19.5c1.5 1.6 3.2 2.3 5 2.3s3.5-.7 5-2.3"
        fill="none"
        stroke="var(--acento)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ variante = "horizontal", className = "" }: Props) {
  if (variante === "monograma") {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-acento">
          <div className="absolute inset-1.5 rounded-full border border-primario/30" />
          <span className="font-serif text-5xl font-light italic text-primario-oscuro">
            M<span className="text-acento">c</span>
          </span>
        </div>
      </div>
    );
  }

  if (variante === "apilado") {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <IconoDiente className="h-16 w-16" />
        <span className="mt-4 font-serif text-4xl font-light leading-none tracking-[0.04em] text-texto">
          Manuela A. Caro
        </span>
        <span className="mt-3 h-px w-12 bg-acento" />
        <span className="mt-3 text-[0.62rem] font-normal uppercase tracking-[0.4em] text-primario">
          Odontología · Ortodoncia
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <IconoDiente className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-normal tracking-[0.04em] text-texto sm:text-[1.7rem]">
          Manuela A. Caro
        </span>
        <span className="mt-1.5 text-[0.58rem] font-normal uppercase tracking-[0.38em] text-primario">
          Odontología · Ortodoncia
        </span>
      </span>
    </div>
  );
}
