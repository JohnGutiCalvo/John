import Image from "next/image";
import { EmblemaMC } from "./Logo";
import { HuecoFoto } from "./ui";

export type VarianteImagen = "doctora" | "combinada" | "logo" | "clinica";

// Sello de texto: «Proveedora certificada Invisalign®».
// (No usamos el logotipo oficial de Invisalign sin el kit de marca de Align.)
export function SelloInvisalign({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-3 border border-acento/60 bg-superficie/95 px-5 py-3 shadow-[0_20px_40px_-24px_rgba(60,30,40,.45)] backdrop-blur ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-acento text-acento">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-[0.6rem] uppercase tracking-[0.25em] text-texto-suave">Proveedora certificada</span>
        <span className="block font-serif text-xl text-texto">Invisalign®</span>
      </span>
    </div>
  );
}

function FotoArco({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
      <Image
        src="/dra-manuela-caro-bata.jpg"
        alt="Dra. Manuela A. Caro"
        width={940}
        height={1254}
        sizes="(min-width: 768px) 384px, 85vw"
        className="relative aspect-[3/4] w-full rounded-t-full bg-white object-cover"
      />
    </div>
  );
}

export function ImagenClinica({ variante }: { variante: VarianteImagen }) {
  if (variante === "doctora") {
    return (
      <div className="relative mx-auto w-full max-w-sm">
        <FotoArco />
        <SelloInvisalign className="absolute -bottom-6 -right-2 sm:-right-10" />
      </div>
    );
  }

  if (variante === "combinada") {
    return (
      <div className="relative mx-auto w-full max-w-sm">
        <HuecoFoto arco texto="Foto del consultorio" className="aspect-[3/4] w-full" />
        <div className="absolute -bottom-8 -left-6 w-36 rounded-full border-4 border-fondo sm:-left-12 sm:w-44">
          <Image
            src="/dra-manuela-caro.png"
            alt="Dra. Manuela A. Caro"
            width={624}
            height={624}
            sizes="176px"
            className="aspect-square w-full rounded-full object-cover"
          />
        </div>
        <SelloInvisalign className="absolute -right-2 top-10 sm:-right-10" />
      </div>
    );
  }

  if (variante === "logo") {
    return (
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
        <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-center rounded-t-full bg-primario-oscuro px-8 text-center">
          <EmblemaMC className="h-40 w-40" color="#fff" />
          <span className="mt-6 font-serif text-3xl font-light text-white">Manuela A. Caro</span>
          <span className="mt-3 h-px w-12 bg-acento" />
          <span className="mt-3 text-[0.6rem] uppercase tracking-[0.4em] text-white/70">
            Odontología · Ortodoncia · Ortopedia de los Maxilares
          </span>
        </div>
        <SelloInvisalign className="absolute -bottom-6 -right-2 sm:-right-10" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-4 rounded-t-full border border-acento/50" aria-hidden="true" />
      <HuecoFoto arco texto="Foto del consultorio" className="relative aspect-[3/4] w-full" />
      <SelloInvisalign className="absolute -bottom-6 -right-2 sm:-right-10" />
    </div>
  );
}
