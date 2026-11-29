import { casosVisibles } from "./casos";

export const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/servicios", texto: "Servicios" },
  ...(casosVisibles.length > 0 ? [{ href: "/casos-de-exito", texto: "Casos de éxito" }] : []),
  { href: "/quienes-somos", texto: "Quiénes somos" },
  { href: "/contacto", texto: "Contacto" },
];
