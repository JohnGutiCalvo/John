// Logo oficial: monograma «MC» con corona de laurel.
// Se pinta con una máscara (public/logo-mc-mascara.png) para que tome
// cualquier color: el de la paleta activa, blanco sobre fondo oscuro, etc.

type Props = {
  variante?: "horizontal" | "apilado";
  className?: string;
};

export function EmblemaMC({
  className = "h-12 w-12",
  color = "var(--primario)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      role="img"
      aria-label="Logo MC"
      className={`inline-block shrink-0 ${className}`}
      style={{
        backgroundColor: color,
        WebkitMaskImage: "url(/logo-mc-mascara.png)",
        maskImage: "url(/logo-mc-mascara.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

export function Logo({ variante = "horizontal", className = "" }: Props) {
  if (variante === "apilado") {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <EmblemaMC className="h-28 w-28" />
        <span className="mt-5 font-serif text-4xl font-light leading-none tracking-[0.04em] text-texto">
          Manuela A. Caro
        </span>
        <span className="mt-3 h-px w-12 bg-acento" />
        <span className="mt-3 text-[0.62rem] font-normal uppercase tracking-[0.35em] text-primario">
          Odontología · Ortodoncia · Ortopedia Maxilar
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <EmblemaMC className="h-12 w-12 sm:h-14 sm:w-14" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-normal tracking-[0.04em] text-texto sm:text-[1.7rem]">
          Manuela A. Caro
        </span>
        <span className="mt-1.5 whitespace-nowrap text-[0.5rem] font-normal uppercase tracking-[0.06em] text-primario sm:text-[0.58rem] sm:tracking-[0.28em]">
          Odontología · Ortodoncia · Ortopedia Maxilar
        </span>
      </span>
    </div>
  );
}
