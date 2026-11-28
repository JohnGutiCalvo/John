import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Privacidad() {
  return (
    <PaginaLegal
      titulo="Política de privacidad"
      secciones={[
        {
          h: "Responsable del tratamiento",
          p: ["[Nombre completo / razón social] · NIF [NIF] · [Dirección] · [email]."],
        },
        {
          h: "Qué datos tratamos y para qué",
          p: [
            "Tratamos los datos que nos facilitas a través del formulario de cita, el teléfono, WhatsApp o el correo electrónico (nombre, teléfono y la información que nos cuentes) con la única finalidad de gestionar tu cita y responder a tus consultas.",
          ],
        },
        {
          h: "Legitimación",
          p: ["La base legal es tu consentimiento al enviarnos tus datos y, en su caso, la prestación del servicio sanitario solicitado."],
        },
        {
          h: "Conservación y destinatarios",
          p: [
            "Conservaremos los datos el tiempo necesario para atender tu solicitud y cumplir con las obligaciones legales. No se cederán a terceros salvo obligación legal. Al usar WhatsApp, los mensajes se tratan también conforme a la política de privacidad de dicho servicio.",
          ],
        },
        {
          h: "Tus derechos",
          p: [
            "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a [email]. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
          ],
        },
      ]}
    />
  );
}
