import Image from "next/image";

// Retrato circular de la doctora con doble aro fino (rosa y dorado).
export function FotoDoctora({ className = "", prioridad = false }: { className?: string; prioridad?: boolean }) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <div className="absolute -inset-5 rounded-full border border-acento/60" aria-hidden="true" />
      <div className="absolute -inset-2.5 rounded-full border border-primario/25" aria-hidden="true" />
      <Image
        src="/dra-manuela-caro.png"
        alt="Dra. Manuela A. Caro, odontóloga y ortodoncista"
        width={624}
        height={624}
        priority={prioridad}
        sizes="(min-width: 768px) 420px, 85vw"
        className="relative h-full w-full rounded-full object-cover"
      />
    </div>
  );
}
