// Copia de src/lib/categorias.ts de la web.
export interface Categoria {
  slug: string;
  nombre: string;
  icono: string;
  subcategorias: { slug: string; nombre: string }[];
}

export const CATEGORIAS: Categoria[] = [
  {
    slug: "vehiculos",
    nombre: "Vehículos",
    icono: "🚗",
    subcategorias: [
      { slug: "autos", nombre: "Autos" },
      { slug: "motos", nombre: "Motos" },
      { slug: "camiones", nombre: "Camiones y utilitarios" },
      { slug: "repuestos", nombre: "Repuestos y accesorios" },
    ],
  },
  {
    slug: "inmuebles",
    nombre: "Inmuebles",
    icono: "🏠",
    subcategorias: [
      { slug: "departamentos-venta", nombre: "Departamentos en venta" },
      { slug: "casas-venta", nombre: "Casas en venta" },
      { slug: "alquiler", nombre: "Alquiler" },
      { slug: "terrenos", nombre: "Terrenos" },
      { slug: "locales", nombre: "Locales y oficinas" },
    ],
  },
  {
    slug: "tecnologia",
    nombre: "Tecnología",
    icono: "📱",
    subcategorias: [
      { slug: "celulares", nombre: "Celulares" },
      { slug: "computadoras", nombre: "Notebooks y PC" },
      { slug: "consolas", nombre: "Consolas y videojuegos" },
      { slug: "audio", nombre: "Audio y video" },
      { slug: "accesorios", nombre: "Accesorios" },
    ],
  },
  {
    slug: "hogar",
    nombre: "Hogar y muebles",
    icono: "🛋️",
    subcategorias: [
      { slug: "muebles", nombre: "Muebles" },
      { slug: "electrodomesticos", nombre: "Electrodomésticos" },
      { slug: "decoracion", nombre: "Decoración" },
      { slug: "jardin", nombre: "Jardín y exterior" },
    ],
  },
  {
    slug: "moda",
    nombre: "Moda y belleza",
    icono: "👗",
    subcategorias: [
      { slug: "ropa", nombre: "Ropa" },
      { slug: "calzado", nombre: "Calzado" },
      { slug: "relojes", nombre: "Relojes y joyas" },
      { slug: "cuidado-personal", nombre: "Cuidado personal" },
    ],
  },
  {
    slug: "servicios",
    nombre: "Servicios",
    icono: "🛠️",
    subcategorias: [
      { slug: "reparaciones", nombre: "Reparaciones" },
      { slug: "construccion", nombre: "Construcción" },
      { slug: "clases", nombre: "Clases y cursos" },
      { slug: "delivery", nombre: "Envíos y fletes" },
      { slug: "profesionales", nombre: "Servicios profesionales" },
    ],
  },
  {
    slug: "empleos",
    nombre: "Empleos",
    icono: "💼",
    subcategorias: [
      { slug: "tiempo-completo", nombre: "Tiempo completo" },
      { slug: "medio-tiempo", nombre: "Medio tiempo" },
      { slug: "freelance", nombre: "Freelance / remoto" },
    ],
  },
  {
    slug: "negocios",
    nombre: "Negocios",
    icono: "🏪",
    subcategorias: [
      { slug: "maquinaria", nombre: "Maquinaria" },
      { slug: "insumos", nombre: "Insumos y materiales" },
      { slug: "fondos-comercio", nombre: "Fondos de comercio" },
    ],
  },
  {
    slug: "deportes",
    nombre: "Deportes",
    icono: "⚽",
    subcategorias: [
      { slug: "bicicletas", nombre: "Bicicletas" },
      { slug: "gimnasio", nombre: "Gimnasio y fitness" },
      { slug: "camping", nombre: "Camping y aire libre" },
    ],
  },
  {
    slug: "mascotas",
    nombre: "Mascotas",
    icono: "🐶",
    subcategorias: [
      { slug: "perros", nombre: "Perros" },
      { slug: "gatos", nombre: "Gatos" },
      { slug: "accesorios-mascotas", nombre: "Accesorios" },
    ],
  },
];

export function getCategoria(slug: string | undefined): Categoria | undefined {
  if (!slug) return undefined;
  return CATEGORIAS.find((c) => c.slug === slug);
}

export function nombreCategoria(slug: string): string {
  return getCategoria(slug)?.nombre ?? slug;
}

export function nombreSubcategoria(categoria: string, sub: string | undefined): string | undefined {
  if (!sub) return undefined;
  return getCategoria(categoria)?.subcategorias.find((s) => s.slug === sub)?.nombre ?? sub;
}
