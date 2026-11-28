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
      <path
        d="M16.5 12.5c-3.6 0-6 2.9-6 6.7 0 3.3 1.3 5.4 2.2 8.2.9 2.9 1.2 8.1 3.6 8.1 2.2 0 2.4-4.6 3.4-7 .6-1.4 1.4-2 2.8-2h3c1.4 0 2.2.6 2.8 2 1 2.4 1.2 7 3.4 7 2.4 0 2.7-5.2 3.6-8.1.9-2.8 2.2-4.9 2.2-8.2 0-3.8-2.4-6.7-6-6.7-2.6 0-3.8 1.4-6 1.4s-3.4-1.4-6-1.4Z"
        fill="none"
        stroke="var(--primario)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 19.5c1.5 1.6 3.2 2.3 5 2.3s3.5-.7 5-2.3"
        fill="none"
        stroke="var(--acento)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ variante = "horizontal", className = "" }: Props) {
  if (variante === "monograma") {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-primario">
          <span className="font-serif text-4xl font-semibold text-primario">
            M<span className="text-acento">C</span>
          </span>
        </div>
      </div>
    );
  }

  if (variante === "apilado") {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <IconoDiente className="h-16 w-16" />
        <span className="mt-3 font-serif text-3xl font-semibold leading-none text-texto">
          Manuela A. Caro
        </span>
        <span className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-primario">
          Odontología · Ortodoncia
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <IconoDiente className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold text-texto sm:text-2xl">
          Manuela A. Caro
        </span>
        <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-primario">
          Odontología · Ortodoncia
        </span>
      </span>
    </div>
  );
}
