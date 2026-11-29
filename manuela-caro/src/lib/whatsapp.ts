import { clinica } from "./clinica";

// Enlace que abre WhatsApp con un mensaje ya escrito.
export function enlaceWhatsApp(mensaje = "Hola, quisiera pedir un turno con la Dra. Manuela A. Caro.") {
  return `https://wa.me/${clinica.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const mensajeServicio = (servicio: string) =>
  `Hola, quisiera pedir un turno para ${servicio} con la Dra. Manuela A. Caro.`;
