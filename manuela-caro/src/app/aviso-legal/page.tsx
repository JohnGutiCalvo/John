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
            "En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de esta web:",
            "Titular: [Nombre completo / razón social] · NIF: [NIF] · Domicilio: [Dirección completa] · Email: [email] · Teléfono: [teléfono].",
            "Profesional sanitaria: Dra. Manuela A. Caro, colegiada nº [número] del Colegio Oficial de Dentistas de [provincia]. Titulación: Grado/Licenciatura en Odontología. Centro sanitario autorizado con nº de registro [número de registro sanitario].",
          ],
        },
        {
          h: "Condiciones de uso",
          p: [
            "El acceso a esta web atribuye la condición de usuario e implica la aceptación de estas condiciones. La información publicada tiene carácter divulgativo y no sustituye en ningún caso la valoración presencial de un profesional.",
          ],
        },
        {
          h: "Propiedad intelectual",
          p: [
            "Los contenidos, el diseño, el logotipo y las imágenes de esta web son propiedad del titular o se usan con autorización. Queda prohibida su reproducción sin consentimiento expreso.",
          ],
        },
        {
          h: "Responsabilidad",
          p: [
            "El titular no se hace responsable del mal uso de los contenidos ni de los daños que pudieran derivarse del acceso a la web o de los enlaces a sitios de terceros.",
          ],
        },
      ]}
    />
  );
}
