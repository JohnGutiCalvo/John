/**
 * Estados de Venezuela. La lista se usa tanto en el formulario de publicación
 * como en los filtros de búsqueda, así que se mantiene en un solo lugar.
 */
export const ESTADOS = [
  "Amazonas",
  "Anzoátegui",
  "Apure",
  "Aragua",
  "Barinas",
  "Bolívar",
  "Carabobo",
  "Cojedes",
  "Delta Amacuro",
  "Distrito Capital",
  "Falcón",
  "Guárico",
  "La Guaira",
  "Lara",
  "Mérida",
  "Miranda",
  "Monagas",
  "Nueva Esparta",
  "Portuguesa",
  "Sucre",
  "Táchira",
  "Trujillo",
  "Yaracuy",
  "Zulia",
] as const;

export type Estado = (typeof ESTADOS)[number];
