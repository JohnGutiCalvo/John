export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl bg-marca-600 text-lg font-black text-white shadow-sm shadow-marca-600/30"
      >
        $
      </span>
      <span className="text-xl font-extrabold tracking-tight text-texto">
        Dólar<span className="text-marca-600">Tienda</span>
      </span>
    </span>
  );
}
