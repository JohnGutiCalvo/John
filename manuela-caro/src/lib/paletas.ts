// Propuestas de color para la web. Los valores reales viven en globals.css.

export const paletas = [
  {
    id: "rosa",
    nombre: "Rosa empolvado y champán",
    descripcion:
      "El rosa exacto del logo con dorado champán sobre fondo marfil, y un vino profundo para contrastes. Sofisticado, femenino y atemporal.",
    colores: ["#b76871", "#5c3a43", "#b8976a", "#f6ebe8", "#fcf8f6"],
  },
  {
    id: "nude",
    nombre: "Nude y oro",
    descripcion:
      "Rosa nude cálido, casi piel, con oro suave. La opción más luminosa y delicada, con aire de consultorio estético de lujo.",
    colores: ["#b5857c", "#6a4840", "#c3a27a", "#f5ebe4", "#fdfaf7"],
  },
  {
    id: "malva",
    nombre: "Malva y ciruela",
    descripcion:
      "Rosa malva con ciruela oscuro y toques dorados. Más profundo y con carácter, muy elegante en tonos oscuros.",
    colores: ["#96687b", "#4b2f3d", "#b5956b", "#f3e8ec", "#fbf8f8"],
  },
] as const;

export type IdPaleta = (typeof paletas)[number]["id"];


export const CLAVE = "mc-paleta";

// Script que se ejecuta antes de pintar para recordar la paleta elegida.
export const scriptPaleta = `try{var p=localStorage.getItem("${CLAVE}");if(${JSON.stringify(paletas.map((x) => x.id))}.indexOf(p)>-1)document.documentElement.dataset.paleta=p}catch(e){}`;

