import type { Metadata } from "next";
import { Boton, Contenedor, TituloSeccion } from "@/components/ui";

export const metadata: Metadata = { title: "¡Gracias!", robots: { index: false } };

export default function Gracias() {
  return (
    <Contenedor className="max-w-2xl py-24 text-center">
      <TituloSeccion etiqueta="Opinión enviada" titulo="¡Muchas gracias!" texto="Recibimos tu opinión. La revisaremos y, si autorizaste su publicación, pronto la vas a ver en la web." centrado />
      <div className="mt-10">
        <Boton href="/">Volver al inicio</Boton>
      </div>
    </Contenedor>
  );
}
