/**
 * Logo oficial de dolarshop (sistema de marca, versión 4): el carrito con el
 * regalo dorado junto al nombre. Los SVG están en `public/marca/` y no se
 * redibujan aquí: el logo no se deforma ni se le cambian los colores.
 *
 * Se elige la versión clara u oscura según el tema del dispositivo, igual que
 * el resto de la interfaz. Proporción del archivo: 306 × 73.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <picture className={`inline-flex shrink-0 ${className}`}>
      <source srcSet="/marca/dolarshop-logo-oscuro.svg" media="(prefers-color-scheme: dark)" />
      <img
        src="/marca/dolarshop-logo.svg"
        alt="dolarshop"
        width={151}
        height={36}
        className="h-9 w-auto"
      />
    </picture>
  );
}
