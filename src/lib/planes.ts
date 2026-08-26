import type { PlanId } from "./types";

export interface Plan {
  id: PlanId;
  nombre: string;
  precioUsd: number;
  dias: number;
  destacado: boolean;
  resumen: string;
  beneficios: string[];
  recomendado?: boolean;
}

export const PLANES: Plan[] = [
  {
    id: "gratis",
    nombre: "Gratis",
    precioUsd: 0,
    dias: 15,
    destacado: false,
    resumen: "Para vender algo puntual sin apuro.",
    beneficios: [
      "15 días publicado",
      "Hasta 4 fotos",
      "Contacto por WhatsApp",
      "Aparece en búsquedas y categorías",
    ],
  },
  {
    id: "destacado",
    nombre: "Destacado",
    precioUsd: 3,
    dias: 30,
    destacado: true,
    resumen: "Tu anuncio de primero en su categoría.",
    beneficios: [
      "30 días publicado",
      "Hasta 8 fotos",
      "Etiqueta “Destacado” en los resultados",
      "Prioridad sobre los anuncios gratis",
      "Aparece en la portada",
    ],
    recomendado: true,
  },
  {
    id: "premium",
    nombre: "Premium",
    precioUsd: 8,
    dias: 45,
    destacado: true,
    resumen: "Máxima exposición para vender rápido.",
    beneficios: [
      "45 días publicado",
      "Hasta 12 fotos",
      "Primer bloque de la portada",
      "Renovación automática cada 7 días",
      "Estadísticas de visitas",
      "Soporte prioritario",
    ],
  },
];

export function getPlan(id: PlanId): Plan {
  return PLANES.find((p) => p.id === id) ?? PLANES[0];
}

export function maxFotos(id: PlanId): number {
  return { gratis: 4, destacado: 8, premium: 12 }[id];
}
