// Opiniones de pacientes publicadas en la web.
//
// Cómo se añaden:
// 1. El paciente deja su opinión en /dejar-opinion (llega a Netlify → Forms).
// 2. Se comprueba que es real y que marcó la autorización de publicación.
// 3. Se copia aquí. Solo nombre e inicial del apellido. Sin datos de salud
//    más allá del tratamiento que el propio paciente indicó.

export type Opinion = {
  nombre: string; // p. ej. "Laura M."
  tratamiento: string; // p. ej. "Invisalign®"
  texto: string;
  fecha: string; // "2026-11"
};

export const opiniones: Opinion[] = [];

// Solo para la vista previa de diseño (no se publica).
export const opinionesDemo: Opinion[] = [
  { nombre: "Laura M.", tratamiento: "Invisalign®", texto: "Me explicó cada paso del tratamiento y estuvo atenta a todas mis dudas. Muy contenta con la experiencia.", fecha: "2026-10" },
  { nombre: "Carlos R.", tratamiento: "Ortodoncia infantil", texto: "Mis hijos van tranquilos a cada control. Tiene mucha paciencia y explica todo con claridad.", fecha: "2026-09" },
  { nombre: "Ana G.", tratamiento: "Ortodoncia con brackets", texto: "Puntual, cercana y muy profesional. Siempre me sentí acompañada durante el tratamiento.", fecha: "2026-08" },
];

export const opinionesVisibles =
  process.env.NEXT_PUBLIC_DEMO === "1" && opiniones.length === 0 ? opinionesDemo : opiniones;
