import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { clinica, contactoDatos } from "@/lib/clinica";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Privacidad() {
  return (
    <PaginaLegal
      titulo="Política de privacidad"
      secciones={[
        {
          h: "1. Responsable de los datos",
          p: [
            `${clinica.titular} (${clinica.doctora}), CUIT ${clinica.cuit}, con domicilio en ${clinica.direccion}. Contacto: ${clinica.telefono}${clinica.email ? ` · ${clinica.email}` : ""}.`,
            "Tratamos tus datos personales conforme a la Ley 25.326 de Protección de los Datos Personales, su Decreto Reglamentario 1558/2001, las normas de la Agencia de Acceso a la Información Pública (AAIP) y la Ley 26.529 de Derechos del Paciente.",
          ],
        },
        {
          h: "2. Qué datos recogemos",
          p: [
            "A través del formulario de turnos: nombre y apellido, teléfono, el tratamiento por el que consultás y el mensaje que quieras escribirnos. Si nos contactás por teléfono, WhatsApp o correo, los datos que nos facilites en esa comunicación.",
            "El tratamiento por el que consultás puede revelar información sobre tu salud, que la ley considera un dato sensible. Por eso te pedimos que no incluyas en el formulario más información de salud que la necesaria para pedir el turno: los detalles clínicos se tratan en la consulta.",
            "No pedimos datos de salud que no sean necesarios ni tomamos decisiones automatizadas con tus datos.",
          ],
        },
        {
          h: "3. Para qué los usamos",
          p: [
            "Exclusivamente para gestionar tu turno, responder tus consultas y, si te convertís en paciente, para tu atención odontológica. No los usamos con fines publicitarios ni los cedemos a terceros, salvo obligación legal.",
            "La historia clínica de los pacientes se confecciona y conserva en el consultorio, de acuerdo con la Ley 26.529, y está amparada por el secreto profesional. Este sitio web no almacena historias clínicas.",
          ],
        },
        {
          h: "4. Consentimiento",
          p: [
            "Al enviar el formulario prestás tu consentimiento libre, expreso e informado para el tratamiento de tus datos con las finalidades indicadas, incluidos los datos de salud que decidas compartir. Facilitar los datos es voluntario, pero sin nombre y teléfono no podemos gestionar el turno.",
            "Si sos menor de edad, el turno debe pedirlo tu madre, padre o representante legal.",
          ],
        },
        {
          h: "5. WhatsApp y transferencia internacional",
          p: [
            "El formulario no guarda tus datos en este sitio: prepara un mensaje que se envía desde tu propio WhatsApp. WhatsApp es un servicio de Meta Platforms, Inc., que puede almacenar la información en servidores fuera de la Argentina, en países que podrían no tener un nivel de protección equivalente. Al usar ese canal prestás tu consentimiento para esa transferencia, conforme al artículo 12 de la Ley 25.326.",
            "El sitio está alojado en Netlify, Inc., que registra datos técnicos de navegación (como la dirección IP) en servidores en el exterior con fines de seguridad y funcionamiento.",
          ],
        },
        {
          h: "6. Conservación y seguridad",
          p: [
            "Conservamos los datos de las solicitudes de turno solo el tiempo necesario para gestionarlas. Los datos de los pacientes se conservan durante los plazos que exige la normativa sanitaria.",
            "Aplicamos medidas técnicas y organizativas para proteger tus datos y garantizar su confidencialidad, de acuerdo con los artículos 9 y 10 de la Ley 25.326.",
          ],
        },
        {
          h: "7. Tus derechos",
          p: [
            `Podés ejercer tus derechos de acceso, rectificación, actualización y supresión de tus datos escribiendo por ${contactoDatos}. Responderemos los pedidos de acceso dentro de los 10 días corridos y los de rectificación, actualización o supresión dentro de los 5 días hábiles, según los artículos 14 y 16 de la Ley 25.326. También podés retirar tu consentimiento en cualquier momento.`,
            "EL TITULAR DE LOS DATOS PERSONALES TIENE LA FACULTAD DE EJERCER EL DERECHO DE ACCESO A LOS MISMOS EN FORMA GRATUITA A INTERVALOS NO INFERIORES A SEIS MESES, SALVO QUE SE ACREDITE UN INTERÉS LEGÍTIMO AL EFECTO CONFORME LO ESTABLECIDO EN EL ARTÍCULO 14, INCISO 3 DE LA LEY N.º 25.326.",
            "LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, EN SU CARÁCTER DE ÓRGANO DE CONTROL DE LA LEY N.º 25.326, TIENE LA ATRIBUCIÓN DE ATENDER LAS DENUNCIAS Y RECLAMOS QUE INTERPONGAN QUIENES RESULTEN AFECTADOS EN SUS DERECHOS POR INCUMPLIMIENTO DE LAS NORMAS VIGENTES EN MATERIA DE PROTECCIÓN DE DATOS PERSONALES.",
          ],
        },
        {
          h: "8. Cambios en esta política",
          p: [
            "Podemos actualizar esta política para adaptarla a cambios normativos o del sitio. La versión vigente es siempre la publicada en esta página, con su fecha de actualización.",
          ],
        },
      ]}
    />
  );
}
