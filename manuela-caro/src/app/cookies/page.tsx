import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { contactoDatos } from "@/lib/clinica";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Cookies() {
  return (
    <PaginaLegal
      titulo="Política de cookies"
      secciones={[
        {
          h: "1. Qué son las cookies",
          p: [
            "Las cookies y tecnologías similares (como el almacenamiento local del navegador) son pequeños archivos o registros que un sitio guarda en tu dispositivo para recordar información sobre tu visita.",
          ],
        },
        {
          h: "2. Qué usa este sitio",
          p: [
            "Este sitio no utiliza cookies de análisis, de publicidad ni de seguimiento, y no comparte información de navegación con redes sociales ni anunciantes.",
            "Solo puede guardar en el almacenamiento local de tu navegador una preferencia técnica de visualización, que no contiene datos personales y no se envía a ningún servidor.",
            "Las tipografías y las imágenes se sirven desde el propio sitio, sin conexiones a servicios de terceros. El proveedor de alojamiento (Netlify) registra datos técnicos de acceso, como la dirección IP, con fines de seguridad y funcionamiento.",
          ],
        },
        {
          h: "3. Servicios de terceros",
          p: [
            "Si usás el botón de WhatsApp o un enlace a mapas, salís de este sitio y se aplican las políticas de cookies y privacidad de esos servicios.",
            "El mapa de la página de contacto no se carga hasta que pulsás «Ver mapa». Solo entonces se conecta con Google Maps, que puede usar sus propias cookies.",
          ],
        },
        {
          h: "4. Cómo gestionarlas",
          p: [
            "Podés borrar o bloquear las cookies y el almacenamiento local desde la configuración de tu navegador. El sitio seguirá funcionando con normalidad.",
            `Si en el futuro se incorporan herramientas de medición o publicidad, actualizaremos esta política y pediremos tu consentimiento previo. Por consultas: ${contactoDatos}.`,
          ],
        },
      ]}
    />
  );
}
