import type { Anuncio, Condicion, PlanId } from "./types";
import { slugify } from "./format";
import { getPlan } from "./planes";

interface Plantilla {
  titulo: string;
  descripcion: string;
  precioUsd: number;
  categoria: string;
  subcategoria: string;
  condicion: Condicion;
  plan: PlanId;
  fotos: number;
  nombre: string;
  whatsapp: string;
  estado: string;
  ciudad: string;
  diasAtras: number;
  vistas: number;
  aceptaOfertas?: boolean;
}

const PLANTILLAS: Plantilla[] = [
  {
    titulo: "Toyota Corolla 2015 automático, único dueño",
    descripcion:
      "Corolla 2015 en excelente estado, 98.000 km originales, motor 1.8, caja automática. Papeles solventes y al día, cauchos nuevos, aire acondicionado frío. Se entrega con revisión hecha en taller autorizado. Acepto intercambio por vehículo de menor valor.",
    precioUsd: 11500,
    categoria: "vehiculos",
    subcategoria: "carros",
    condicion: "usado",
    plan: "premium",
    fotos: 3,
    nombre: "Automotriz El Trébol",
    whatsapp: "0414-1234567",
    estado: "Distrito Capital",
    ciudad: "Caracas",
    diasAtras: 1,
    vistas: 412,
    aceptaOfertas: true,
  },
  {
    titulo: "Apartamento 3 habitaciones en Los Palos Grandes",
    descripcion:
      "Apartamento de 118 m², 3 habitaciones, 2 baños, cocina equipada, puesto de estacionamiento techado y maletero. Edificio con vigilancia 24 horas, planta eléctrica y tanque de agua propio. A dos cuadras del metro. Documentos listos para protocolizar.",
    precioUsd: 89000,
    categoria: "inmuebles",
    subcategoria: "apartamentos-venta",
    condicion: "usado",
    plan: "premium",
    fotos: 3,
    nombre: "Inmobiliaria Ávila",
    whatsapp: "0212-9876543",
    estado: "Distrito Capital",
    ciudad: "Caracas",
    diasAtras: 2,
    vistas: 733,
  },
  {
    titulo: "iPhone 13 128GB liberado, batería 92%",
    descripcion:
      "iPhone 13 de 128 GB, color medianoche, liberado de fábrica para cualquier operadora. Batería al 92% de salud, sin detalles en pantalla ni carcasa. Incluye caja original, cable USB-C y forro de silicona. Se permite revisar antes de comprar.",
    precioUsd: 430,
    categoria: "tecnologia",
    subcategoria: "celulares",
    condicion: "como-nuevo",
    plan: "destacado",
    fotos: 2,
    nombre: "Daniela R.",
    whatsapp: "0424-5551212",
    estado: "Miranda",
    ciudad: "Los Teques",
    diasAtras: 1,
    vistas: 268,
    aceptaOfertas: true,
  },
  {
    titulo: "Laptop Lenovo ThinkPad T480 i7 16GB SSD 512",
    descripcion:
      "ThinkPad T480 con procesador i7 de 8va generación, 16 GB de RAM y disco sólido de 512 GB. Ideal para diseño, programación o trabajo remoto. Teclado retroiluminado, doble batería, Windows 11 instalado. Se entrega con cargador original.",
    precioUsd: 385,
    categoria: "tecnologia",
    subcategoria: "computadoras",
    condicion: "usado",
    plan: "destacado",
    fotos: 2,
    nombre: "TecnoStore Valencia",
    whatsapp: "0241-7778899",
    estado: "Carabobo",
    ciudad: "Valencia",
    diasAtras: 3,
    vistas: 194,
  },
  {
    titulo: "Juego de muebles de sala en cuero sintético",
    descripcion:
      "Juego de sala de 3-2-1 puestos en cuero sintético color chocolate. Estructura de madera maciza, espuma de alta densidad. Muy poco uso, sin roturas ni manchas. Se entrega desarmado para facilitar el traslado. Flete disponible dentro de la ciudad.",
    precioUsd: 520,
    categoria: "hogar",
    subcategoria: "muebles",
    condicion: "como-nuevo",
    plan: "gratis",
    fotos: 2,
    nombre: "Muebles La Casona",
    whatsapp: "0261-4443322",
    estado: "Zulia",
    ciudad: "Maracaibo",
    diasAtras: 4,
    vistas: 87,
    aceptaOfertas: true,
  },
  {
    titulo: "Nevera Samsung 14 pies, inverter, como nueva",
    descripcion:
      "Nevera Samsung de 14 pies cúbicos con tecnología inverter, muy bajo consumo eléctrico. Dos años de uso, funciona perfecto, congelador amplio y dispensador de agua. Se vende por mudanza. Precio conversable a comprador serio.",
    precioUsd: 610,
    categoria: "hogar",
    subcategoria: "electrodomesticos",
    condicion: "como-nuevo",
    plan: "destacado",
    fotos: 2,
    nombre: "Jesús M.",
    whatsapp: "0412-3216549",
    estado: "Lara",
    ciudad: "Barquisimeto",
    diasAtras: 2,
    vistas: 156,
    aceptaOfertas: true,
  },
  {
    titulo: "Servicio de instalación y reparación de aires acondicionados",
    descripcion:
      "Técnico refrigerista con 12 años de experiencia. Instalación de split, mantenimiento preventivo, recarga de gas, cambio de compresores y tarjetas. Trabajo garantizado por 3 meses. Atiendo Caracas y Altos Mirandinos, presupuesto sin compromiso.",
    precioUsd: 25,
    categoria: "servicios",
    subcategoria: "reparaciones",
    condicion: "nuevo",
    plan: "destacado",
    fotos: 2,
    nombre: "Refrigeración Torres",
    whatsapp: "0416-8081234",
    estado: "Miranda",
    ciudad: "Guarenas",
    diasAtras: 5,
    vistas: 341,
  },
  {
    titulo: "Yamaha FZ 2.0 modelo 2020, papeles al día",
    descripcion:
      "Moto Yamaha FZ 2.0 del año 2020 con 18.000 km. Cauchos en buen estado, cadena y kit recién cambiados, frenos revisados. Papeles completamente al día y a nombre del vendedor. Se entrega con dos cascos.",
    precioUsd: 1750,
    categoria: "vehiculos",
    subcategoria: "motos",
    condicion: "usado",
    plan: "gratis",
    fotos: 2,
    nombre: "Carlos A.",
    whatsapp: "0426-1122334",
    estado: "Aragua",
    ciudad: "Maracay",
    diasAtras: 6,
    vistas: 129,
    aceptaOfertas: true,
  },
  {
    titulo: "Bicicleta MTB Trek Marlin 5 aro 29",
    descripcion:
      "Trek Marlin 5 aro 29, talla M, frenos de disco hidráulicos, 21 velocidades Shimano. Usada solo en ciclovía, sin golpes. Incluye porta ánfora, luces recargables y candado. Vendo por cambio a talla más grande.",
    precioUsd: 340,
    categoria: "deportes",
    subcategoria: "bicicletas",
    condicion: "como-nuevo",
    plan: "gratis",
    fotos: 2,
    nombre: "Andrea P.",
    whatsapp: "0414-7654321",
    estado: "Mérida",
    ciudad: "Mérida",
    diasAtras: 7,
    vistas: 98,
  },
  {
    titulo: "Local comercial 60 m² en centro comercial",
    descripcion:
      "Local de 60 m² en planta baja de centro comercial con alto tránsito. Baño privado, santamaría, aire acondicionado instalado y punto de electricidad trifásico. Condominio incluye vigilancia y planta eléctrica. Ideal para tienda o farmacia.",
    precioUsd: 42000,
    categoria: "inmuebles",
    subcategoria: "locales",
    condicion: "usado",
    plan: "destacado",
    fotos: 2,
    nombre: "Grupo Inmobiliario Centro",
    whatsapp: "0251-3334455",
    estado: "Lara",
    ciudad: "Barquisimeto",
    diasAtras: 8,
    vistas: 221,
  },
  {
    titulo: "Cachorros golden retriever con vacunas",
    descripcion:
      "Cachorros golden retriever de 2 meses, desparasitados y con primera vacuna aplicada. Padres a la vista, ambos con pedigrí. Entregados con carnet de vacunación y su primer paquete de alimento. Machos y hembras disponibles.",
    precioUsd: 180,
    categoria: "mascotas",
    subcategoria: "perros",
    condicion: "nuevo",
    plan: "gratis",
    fotos: 2,
    nombre: "Criadero Los Robles",
    whatsapp: "0412-9090909",
    estado: "Carabobo",
    ciudad: "Naguanagua",
    diasAtras: 3,
    vistas: 305,
  },
  {
    titulo: "Se solicita vendedor de mostrador con experiencia",
    descripcion:
      "Tienda de repuestos solicita vendedor de mostrador con mínimo 2 años de experiencia en el ramo. Horario de lunes a sábado, sueldo base más comisiones por venta. Requisito indispensable: manejo de sistema administrativo y buena presencia.",
    precioUsd: 200,
    categoria: "empleos",
    subcategoria: "tiempo-completo",
    condicion: "nuevo",
    plan: "gratis",
    fotos: 1,
    nombre: "Repuestos San Miguel",
    whatsapp: "0243-5556677",
    estado: "Aragua",
    ciudad: "Maracay",
    diasAtras: 4,
    vistas: 412,
  },
  {
    titulo: "PlayStation 5 Slim con dos controles y 3 juegos",
    descripcion:
      "PS5 Slim edición con lector de discos, 1 TB. Incluye dos controles DualSense y tres juegos físicos: EA FC 25, Spider-Man 2 y Gran Turismo 7. Todo en caja, comprado hace 5 meses, factura disponible.",
    precioUsd: 520,
    categoria: "tecnologia",
    subcategoria: "consolas",
    condicion: "como-nuevo",
    plan: "premium",
    fotos: 3,
    nombre: "GameZone",
    whatsapp: "0414-2223344",
    estado: "Distrito Capital",
    ciudad: "Caracas",
    diasAtras: 1,
    vistas: 588,
    aceptaOfertas: true,
  },
  {
    titulo: "Clases particulares de matemática y física",
    descripcion:
      "Profesor universitario dicta clases particulares de matemática y física para bachillerato y primeros semestres. Presencial en zona este o por videollamada. Material de apoyo incluido y evaluaciones de práctica antes de cada examen.",
    precioUsd: 12,
    categoria: "servicios",
    subcategoria: "clases",
    condicion: "nuevo",
    plan: "gratis",
    fotos: 1,
    nombre: "Prof. Luis Herrera",
    whatsapp: "0424-6667788",
    estado: "Miranda",
    ciudad: "Baruta",
    diasAtras: 9,
    vistas: 143,
  },
  {
    titulo: "Vestidos de fiesta importados, tallas S a XL",
    descripcion:
      "Vestidos de fiesta importados, nuevos con etiqueta. Disponibles en tallas S, M, L y XL en varios colores. Ideales para graduaciones, bodas y eventos. Envíos a todo el país por empresa de encomiendas, pago móvil o Zelle.",
    precioUsd: 65,
    categoria: "moda",
    subcategoria: "ropa",
    condicion: "nuevo",
    plan: "destacado",
    fotos: 3,
    nombre: "Boutique Bella",
    whatsapp: "0412-4445566",
    estado: "Zulia",
    ciudad: "Maracaibo",
    diasAtras: 2,
    vistas: 232,
  },
  {
    titulo: "Compresor industrial 5HP trifásico",
    descripcion:
      "Compresor industrial de 5 HP, tanque de 300 litros, motor trifásico en perfecto funcionamiento. Usado en taller de latonería, se vende por cierre de operaciones. Se entrega con mangueras y manómetro nuevo.",
    precioUsd: 1200,
    categoria: "negocios",
    subcategoria: "maquinaria",
    condicion: "usado",
    plan: "gratis",
    fotos: 2,
    nombre: "Taller Hermanos Rivas",
    whatsapp: "0416-1231234",
    estado: "Bolívar",
    ciudad: "Puerto Ordaz",
    diasAtras: 11,
    vistas: 76,
    aceptaOfertas: true,
  },
  {
    titulo: "Casa quinta 4 habitaciones con piscina",
    descripcion:
      "Casa quinta de 320 m² de construcción sobre terreno de 600 m². Cuatro habitaciones, 3 baños, sala, comedor, cocina con isla, piscina y área de parrillera. Estacionamiento para 4 vehículos, pozo de agua y planta eléctrica.",
    precioUsd: 135000,
    categoria: "inmuebles",
    subcategoria: "casas-venta",
    condicion: "usado",
    plan: "premium",
    fotos: 3,
    nombre: "Inversiones Delta",
    whatsapp: "0212-5551000",
    estado: "Miranda",
    ciudad: "Guatire",
    diasAtras: 5,
    vistas: 497,
  },
  {
    titulo: "Cauchos 195/60 R15 nuevos, juego de 4",
    descripcion:
      "Juego de 4 cauchos nuevos 195/60 R15, marca reconocida, con DOT reciente. Precio por el juego completo. Incluye montaje y balanceo gratis en nuestro local. También vendemos por unidad.",
    precioUsd: 240,
    categoria: "vehiculos",
    subcategoria: "repuestos",
    condicion: "nuevo",
    plan: "destacado",
    fotos: 2,
    nombre: "Auto Repuestos JM",
    whatsapp: "0426-8887766",
    estado: "Carabobo",
    ciudad: "Valencia",
    diasAtras: 6,
    vistas: 167,
  },
  {
    titulo: "Diseño de logos e identidad de marca",
    descripcion:
      "Diseñador gráfico freelance con portafolio comprobable. Creación de logo, paleta de colores, tipografías y manual de marca básico. Entrega en 5 días hábiles con dos rondas de cambios incluidas. Archivos editables en todos los formatos.",
    precioUsd: 80,
    categoria: "servicios",
    subcategoria: "profesionales",
    condicion: "nuevo",
    plan: "gratis",
    fotos: 1,
    nombre: "Estudio Pixel",
    whatsapp: "0414-3334455",
    estado: "Distrito Capital",
    ciudad: "Caracas",
    diasAtras: 10,
    vistas: 119,
  },
  {
    titulo: "Terreno 1.200 m² con servicios en zona urbana",
    descripcion:
      "Terreno plano de 1.200 m² con documentos en regla, cercado en su totalidad. Cuenta con acometida de agua, electricidad y calle asfaltada. Apto para construcción de vivienda o galpón. Zona tranquila y en crecimiento.",
    precioUsd: 28000,
    categoria: "inmuebles",
    subcategoria: "terrenos",
    condicion: "nuevo",
    plan: "gratis",
    fotos: 2,
    nombre: "Ramón G.",
    whatsapp: "0251-9998877",
    estado: "Portuguesa",
    ciudad: "Acarigua",
    diasAtras: 13,
    vistas: 64,
    aceptaOfertas: true,
  },
];

function fotosPara(categoria: string, cantidad: number): string[] {
  return Array.from({ length: cantidad }, (_, i) => `/muestras/${categoria}-${i + 1}.svg`);
}

/**
 * Genera el catálogo inicial. Las fechas se calculan relativas al arranque
 * para que los anuncios siempre se vean recientes en una instalación nueva.
 */
export function anunciosDeEjemplo(ahora = new Date()): Anuncio[] {
  const dia = 24 * 60 * 60 * 1000;

  return PLANTILLAS.map((plantilla, indice) => {
    const plan = getPlan(plantilla.plan);
    const creado = new Date(ahora.getTime() - plantilla.diasAtras * dia);
    const id = `seed-${String(indice + 1).padStart(3, "0")}`;

    return {
      id,
      slug: `${slugify(plantilla.titulo)}-${String(indice + 1).padStart(3, "0")}`,
      titulo: plantilla.titulo,
      descripcion: plantilla.descripcion,
      precioUsd: plantilla.precioUsd,
      aceptaOfertas: plantilla.aceptaOfertas ?? false,
      condicion: plantilla.condicion,
      categoria: plantilla.categoria,
      subcategoria: plantilla.subcategoria,
      fotos: fotosPara(plantilla.categoria, plantilla.fotos),
      contacto: {
        nombre: plantilla.nombre,
        whatsapp: plantilla.whatsapp,
        estado: plantilla.estado,
        ciudad: plantilla.ciudad,
      },
      plan: plan.id,
      estado: "activo",
      destacado: plan.destacado,
      vistas: plantilla.vistas,
      creadoEn: creado.toISOString(),
      expiraEn: new Date(creado.getTime() + plan.dias * dia).toISOString(),
      ownerToken: `semilla-${id}`,
    } satisfies Anuncio;
  });
}
