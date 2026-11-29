import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { clinica } from "@/lib/clinica";

export const metadata: Metadata = { title: "Aviso legal" };

export default function AvisoLegal() {
  return (
    <PaginaLegal
      titulo="Aviso legal"
      secciones={[
        {
          h: "1. Titular del sitio",
          p: [
            `Este sitio web (${clinica.dominio}) pertenece a ${clinica.titular}, CUIT ${clinica.cuit}, con domicilio profesional en ${clinica.direccion}, República Argentina.`,
            `Contacto: teléfono y WhatsApp ${clinica.telefono}${clinica.email ? ` · correo electrónico ${clinica.email}` : ""}.`,
          ],
        },
        {
          h: "2. Datos de la profesional",
          p: [
            `${clinica.doctora}. ${clinica.tituloProfesional}. Matrícula Nacional ${clinica.matricula.replace("M.N. ", "N.º ")}.`,
            `Consultorio habilitado en la Ciudad Autónoma de Buenos Aires: ${clinica.habilitacion}.`,
            "La información profesional se publica conforme a la Ley 17.132 de Ejercicio de la Medicina, Odontología y Actividades de Colaboración y su Decreto Reglamentario 6216/67.",
          ],
        },
        {
          h: "3. Carácter de la información",
          p: [
            "Los contenidos de este sitio tienen fines exclusivamente informativos y de divulgación. No constituyen un diagnóstico, una indicación terapéutica ni reemplazan la consulta y la evaluación presencial con una profesional de la odontología.",
            "Cada tratamiento se indica de forma personalizada tras la evaluación clínica. Los tiempos y resultados descriptos son orientativos y pueden variar según las características de cada paciente.",
            "Las imágenes de ambientes y tratamientos que no correspondan al consultorio se identifican como ilustrativas.",
          ],
        },
        {
          h: "4. Turnos, honorarios y presupuestos",
          p: [
            "Los turnos solicitados a través del sitio o de WhatsApp quedan sujetos a confirmación. Este sitio no permite contratar ni pagar servicios en línea.",
            "Los honorarios no se publican en el sitio: se informan antes de iniciar cualquier tratamiento mediante un presupuesto, conforme a la Ley 24.240 de Defensa del Consumidor.",
          ],
        },
        {
          h: "5. Propiedad intelectual y marcas",
          p: [
            "El diseño, los textos, el logotipo y las fotografías de la profesional son propiedad de la titular y están protegidos por la Ley 11.723 de Propiedad Intelectual. No se permite su reproducción total o parcial sin autorización escrita.",
            "Invisalign® es una marca registrada de Align Technology, Inc. Su mención en este sitio identifica el sistema de alineadores con el que trabaja la profesional y no implica titularidad sobre la marca.",
          ],
        },
        {
          h: "6. Enlaces a terceros",
          p: [
            "El sitio puede incluir enlaces a servicios de terceros (por ejemplo, WhatsApp o mapas). La titular no es responsable de los contenidos ni de las políticas de esos servicios.",
          ],
        },
        {
          h: "7. Ley aplicable y jurisdicción",
          p: [
            "Este aviso se rige por las leyes de la República Argentina. Ante cualquier controversia serán competentes los tribunales ordinarios de la Ciudad Autónoma de Buenos Aires, sin perjuicio de los derechos que la Ley 24.240 reconoce a los consumidores.",
          ],
        },
      ]}
    />
  );
}
