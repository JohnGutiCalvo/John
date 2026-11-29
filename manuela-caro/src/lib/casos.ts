// Casos de éxito (antes / después).
//
// Cómo se añade un caso:
// 1. Guardar las dos fotos en public/casos/ (p. ej. caso-01-antes.jpg y
//    caso-01-despues.jpg), con el mismo encuadre y SOLO la zona de la boca.
// 2. Tener el consentimiento escrito del paciente para publicar las fotos.
// 3. Añadir un objeto a la lista `casos`. «servicio» es el slug del
//    tratamiento (ver src/lib/servicios.ts) para que aparezca en su página.

export type Caso = {
  id: string;
  servicio: string; // slug del servicio
  titulo: string;
  descripcion: string;
  duracion?: string;
  antes: string; // ruta en /public
  despues: string;
};

export const casos: Caso[] = [];

// Solo para la vista previa de diseño (no se publica).
export const casosDemo: Caso[] = [
  {
    id: "demo-1",
    servicio: "ortodoncia-invisible",
    titulo: "Apiñamiento anterior",
    descripcion: "Alineación de los dientes delanteros con alineadores Invisalign®.",
    duracion: "10 meses",
    antes: "",
    despues: "",
  },
  {
    id: "demo-2",
    servicio: "ortodoncia-brackets",
    titulo: "Mordida profunda",
    descripcion: "Corrección de la mordida con brackets estéticos.",
    duracion: "18 meses",
    antes: "",
    despues: "",
  },
  {
    id: "demo-3",
    servicio: "ortodoncia-infantil",
    titulo: "Mordida cruzada",
    descripcion: "Ortopedia funcional para expandir el maxilar superior.",
    duracion: "8 meses",
    antes: "",
    despues: "",
  },
];

export const casosVisibles =
  process.env.NEXT_PUBLIC_DEMO === "1" && casos.length === 0 ? casosDemo : casos;

export const casosDeServicio = (slug: string) => casosVisibles.filter((c) => c.servicio === slug);
