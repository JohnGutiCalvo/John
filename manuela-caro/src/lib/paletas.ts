// Propuestas de color para la web. Los valores reales viven en globals.css.

export const paletas = [
  {
    id: "salvia",
    nombre: "Salvia y arena",
    descripcion:
      "Verde salvia con tonos arena. Transmite calma, naturalidad y cercanía. Muy actual en clínicas boutique.",
    colores: ["#5b7a6a", "#3f5a4c", "#c8a27a", "#f3efe7", "#fbf9f5"],
  },
  {
    id: "azul",
    nombre: "Azul clínico",
    descripcion:
      "Azul profundo con un toque aguamarina. Clásico del sector salud: confianza, limpieza y profesionalidad.",
    colores: ["#1f5f8b", "#143f5e", "#3bb3a9", "#eef4f8", "#f8fbfd"],
  },
  {
    id: "rosa",
    nombre: "Rosa empolvado",
    descripcion:
      "Rosa suave con dorado. Elegante, cálido y femenino; ideal para una marca personal de doctora.",
    colores: ["#a5676f", "#7a4850", "#b89a6a", "#f7efeb", "#fdf9f7"],
  },
  {
    id: "turquesa",
    nombre: "Turquesa y coral",
    descripcion:
      "Turquesa fresco con acento coral. Alegre y cercano; conecta muy bien con familias y niños.",
    colores: ["#148c8c", "#0d6363", "#ec8a6c", "#eef7f6", "#f9fcfc"],
  },
] as const;

export type IdPaleta = (typeof paletas)[number]["id"];


export const CLAVE = "mc-paleta";

// Script que se ejecuta antes de pintar para recordar la paleta elegida.
export const scriptPaleta = `try{var p=localStorage.getItem("${CLAVE}");if(p)document.documentElement.dataset.paleta=p}catch(e){}`;

