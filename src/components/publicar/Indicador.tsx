export const PASOS = [
  { titulo: "Categoría", descripcion: "¿Qué vas a publicar?" },
  { titulo: "Detalles", descripcion: "Título, precio y descripción" },
  { titulo: "Fotos", descripcion: "Mostrá lo que vendés" },
  { titulo: "Vendedor", descripcion: "Quién vende y contacto" },
  { titulo: "Destacar", descripcion: "Opcional" },
];

export function Indicador({ paso }: { paso: number }) {
  return (
    <nav aria-label="Progreso de la publicación">
      <ol className="flex items-center gap-1">
        {PASOS.map((item, i) => {
          const completado = i < paso;
          const activo = i === paso;
          return (
            <li key={item.titulo} className="flex flex-1 flex-col gap-2">
              <span
                aria-hidden
                className={`h-1.5 rounded-full transition ${
                  completado ? "bg-marca-500" : activo ? "bg-marca-400" : "bg-borde"
                }`}
              />
              <span
                className={`hidden text-xs font-medium sm:block ${
                  activo ? "text-marca-700" : completado ? "text-texto" : "text-texto-suave"
                }`}
              >
                {i + 1}. {item.titulo}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-sm text-texto-suave sm:hidden">
        Paso {paso + 1} de {PASOS.length}: {PASOS[paso].titulo}
      </p>
    </nav>
  );
}
