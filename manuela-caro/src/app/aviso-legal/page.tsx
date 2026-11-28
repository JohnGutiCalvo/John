import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Aviso legal" };

export default function AvisoLegal() {
  return (
    <PaginaLegal
      titulo="Aviso legal"
      secciones={[
        {
          h: "Titular del sitio web",
          p: [
            "Titular: [Nombre completo / razón social] · CUIT: [CUIT] · Domicilio: [Dirección completa] · Email: [email] · Teléfono: [teléfono].",
            "Profesional responsable: Dra. Manuela A. Caro, odontóloga. Matrícula Nacional N.º [número] / Matrícula Provincial N.º [número]. Especialidad: Ortodoncia [indicar título o certificación de especialista].",
            "Consultorio habilitado por [organismo de habilitación] bajo el N.º [número de habilitación].",
          ],
        },
        {
          h: "Condiciones de uso",
          p: [
            "El acceso a esta web implica la aceptación de estas condiciones. La información publicada tiene carácter divulgativo y no reemplaza en ningún caso la consulta y la evaluación presencial de un profesional.",
          ],
        },
        {
          h: "Propiedad intelectual",
          p: [
            "Los contenidos, el diseño, el logotipo y las imágenes de esta web son propiedad del titular o se usan con autorización, y están protegidos por la Ley 11.723 de Propiedad Intelectual. Queda prohibida su reproducción sin consentimiento expreso.",
          ],
        },
        {
          h: "Responsabilidad",
          p: [
            "El titular no se responsabiliza por el mal uso de los contenidos ni por los daños que pudieran derivarse del acceso a la web o de los enlaces a sitios de terceros.",
          ],
        },
      ]}
    />
  );
}
