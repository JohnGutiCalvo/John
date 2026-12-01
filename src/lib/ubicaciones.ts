/**
 * Provincias de Argentina. La lista se usa tanto en el formulario de publicación
 * como en los filtros de búsqueda, así que se mantiene en un solo lugar.
 * (El campo se sigue llamando `estado` en los datos por compatibilidad.)
 */
export const ESTADOS = [
  "Ciudad Autónoma de Buenos Aires",
  "Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
] as const;

export type Estado = (typeof ESTADOS)[number];
