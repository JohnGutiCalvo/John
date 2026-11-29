// Catálogo de servicios. Las descripciones son textos provisionales: se
// sustituirán por las explicaciones que nos pase la doctora para cada uno.

export type Categoria =
  | "Ortodoncia"
  | "Odontología general"
  | "Estética dental"
  | "Rehabilitación oral"
  | "Odontopediatría";

export type Servicio = {
  slug: string;
  nombre: string;
  categoria: Categoria;
  resumen: string;
  icono: IconoServicio;
  destacado?: boolean;
  imagen?: string; // foto del tratamiento en /public (opcional)
};

export type IconoServicio =
  | "brackets"
  | "alineador"
  | "nino"
  | "revision"
  | "limpieza"
  | "empaste"
  | "endodoncia"
  | "encia"
  | "blanqueamiento"
  | "carilla"
  | "implante"
  | "protesis"
  | "urgencia"
  | "ferula"
  | "noche";

export const categorias: { nombre: Categoria; descripcion: string }[] = [
  {
    nombre: "Ortodoncia",
    descripcion: "Alineamos tus dientes y corregimos la mordida a cualquier edad.",
  },
  {
    nombre: "Odontología general",
    descripcion: "Prevención, diagnóstico y tratamiento para una boca sana.",
  },
  {
    nombre: "Estética dental",
    descripcion: "Una sonrisa más blanca, armónica y natural.",
  },
  {
    nombre: "Rehabilitación oral",
    descripcion: "Recuperamos la función y la estética de las piezas perdidas.",
  },
  {
    nombre: "Odontopediatría",
    descripcion: "Cuidado dental adaptado a los más pequeños de la casa.",
  },
];

export const servicios: Servicio[] = [
  // Ortodoncia
  {
    slug: "ortodoncia-brackets",
    nombre: "Ortodoncia con brackets",
    categoria: "Ortodoncia",
    resumen:
      "Brackets metálicos o estéticos de zafiro y cerámica para corregir la posición de los dientes con precisión.",
    icono: "brackets",
    destacado: true,
  },
  {
    slug: "ortodoncia-invisible",
    nombre: "Ortodoncia invisible · Invisalign®",
    categoria: "Ortodoncia",
    resumen:
      "Alineadores transparentes Invisalign®, prácticamente invisibles y removibles. Somos proveedores certificados.",
    icono: "alineador",
    destacado: true,
  },
  {
    slug: "ortodoncia-infantil",
    nombre: "Ortodoncia infantil y ortopedia funcional",
    categoria: "Ortodoncia",
    resumen:
      "Ortodoncia interceptiva para guiar el crecimiento de los maxilares y prevenir problemas futuros.",
    icono: "nino",
    destacado: true,
  },
  {
    slug: "retenedores",
    nombre: "Contención post-ortodoncia",
    categoria: "Ortodoncia",
    resumen:
      "Contención fija o removible para mantener en el tiempo el resultado de tu tratamiento.",
    icono: "ferula",
  },
  {
    slug: "bruxismo",
    nombre: "Tratamiento del bruxismo · Placa miorrelajante",
    categoria: "Odontología general",
    resumen:
      "Placa a medida para proteger tus dientes y relajar la musculatura si apretás o rechinás los dientes.",
    icono: "noche",
    destacado: true,
  },

  // Odontología general
  {
    slug: "revision-diagnostico",
    nombre: "Consulta y diagnóstico",
    categoria: "Odontología general",
    resumen:
      "Exploración completa, radiografías y un plan de tratamiento claro y personalizado.",
    icono: "revision",
    destacado: true,
  },
  {
    slug: "limpieza-dental",
    nombre: "Limpieza dental",
    categoria: "Odontología general",
    resumen:
      "Higiene profesional para eliminar sarro y manchas y mantener tus encías sanas.",
    icono: "limpieza",
  },
  {
    slug: "empastes",
    nombre: "Arreglos (obturaciones)",
    categoria: "Odontología general",
    resumen:
      "Tratamos las caries con materiales estéticos del mismo color que tu diente.",
    icono: "empaste",
  },
  {
    slug: "endodoncia",
    nombre: "Endodoncia",
    categoria: "Odontología general",
    resumen:
      "Salvamos el diente cuando el nervio está dañado, eliminando el dolor y la infección.",
    icono: "endodoncia",
  },
  {
    slug: "periodoncia",
    nombre: "Periodoncia",
    categoria: "Odontología general",
    resumen:
      "Tratamiento de encías inflamadas o que sangran (gingivitis y periodontitis).",
    icono: "encia",
  },

  // Estética
  {
    slug: "blanqueamiento",
    nombre: "Blanqueamiento dental",
    categoria: "Estética dental",
    resumen:
      "Aclaramos varios tonos el color de tus dientes de forma segura y controlada.",
    icono: "blanqueamiento",
    destacado: true,
  },
  {
    slug: "carillas",
    nombre: "Carillas dentales",
    categoria: "Estética dental",
    resumen:
      "Láminas finas de composite o porcelana para mejorar forma, color y tamaño.",
    icono: "carilla",
  },

  // Rehabilitación
  {
    slug: "protesis",
    nombre: "Prótesis y coronas",
    categoria: "Rehabilitación oral",
    resumen:
      "Coronas, puentes y prótesis fijas o removibles hechas a medida.",
    icono: "protesis",
  },

  // Odontopediatría
  {
    slug: "odontopediatria",
    nombre: "Odontología infantil",
    categoria: "Odontopediatría",
    resumen:
      "Primeras visitas, selladores y flúor en un ambiente tranquilo y amable para los niños.",
    icono: "nino",
  },
  {
    slug: "urgencias",
    nombre: "Urgencias dentales",
    categoria: "Odontología general",
    resumen:
      "Dolor, golpes o roturas: te atendemos lo antes posible para aliviarte.",
    icono: "urgencia",
  },
];

export function servicioPorSlug(slug: string) {
  return servicios.find((s) => s.slug === slug);
}
