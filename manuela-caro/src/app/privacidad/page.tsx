import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Privacidad() {
  return (
    <PaginaLegal
      titulo="Política de privacidad"
      secciones={[
        {
          h: "Responsable de los datos",
          p: ["[Nombre completo / razón social] · CUIT [CUIT] · [Dirección] · [email]."],
        },
        {
          h: "Qué datos tratamos y para qué",
          p: [
            "Tratamos los datos que nos facilitás a través del formulario de turnos, el teléfono, WhatsApp o el correo electrónico (nombre, teléfono y la información que nos cuentes) con la única finalidad de gestionar tu turno y responder tus consultas.",
            "Los datos se tratan de forma confidencial, de acuerdo con la Ley 25.326 de Protección de los Datos Personales y la Ley 26.529 de Derechos del Paciente.",
          ],
        },
        {
          h: "Conservación y destinatarios",
          p: [
            "Conservaremos los datos el tiempo necesario para atender tu solicitud y cumplir con las obligaciones legales. No se cederán a terceros salvo obligación legal. Al usar WhatsApp, los mensajes también se rigen por la política de privacidad de dicho servicio.",
          ],
        },
        {
          h: "Tus derechos",
          p: [
            "Podés ejercer tus derechos de acceso, rectificación, actualización y supresión escribiendo a [email].",
            "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto, conforme lo establecido en el artículo 14, inciso 3 de la Ley N.º 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
          ],
        },
      ]}
    />
  );
}
