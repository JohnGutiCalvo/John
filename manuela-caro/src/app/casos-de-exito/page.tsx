import type { Metadata } from "next";
import { AvisoCasos, TarjetaCaso } from "@/components/TarjetaCaso";
import { Boton, Contenedor, TituloSeccion } from "@/components/ui";
import { casosVisibles } from "@/lib/casos";
import { enlaceWhatsApp, mensajeServicio } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Casos de éxito",
  description: "Casos reales de ortodoncia y ortopedia de los maxilares: antes y después de cada tratamiento.",
};

export default function CasosDeExito() {
  return (
    <>
      <section className="bg-fondo-alt py-16 md:py-20">
        <Contenedor>
          <TituloSeccion
            etiqueta="Casos de éxito"
            titulo="Antes y después"
            texto="Algunos de los tratamientos realizados en el consultorio. Deslizá sobre cada imagen para comparar."
          />
        </Contenedor>
      </section>
      <Contenedor className="py-16">
        {casosVisibles.length > 0 ? (
          <>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {casosVisibles.map((c) => (
                <TarjetaCaso key={c.id} caso={c} />
              ))}
            </div>
            <AvisoCasos />
          </>
        ) : (
          <p className="text-texto-suave">Muy pronto vas a poder ver aquí casos reales del consultorio.</p>
        )}
        <div className="mt-14 text-center">
          <Boton href={enlaceWhatsApp()}>Pedí tu turno</Boton>
        </div>
      </Contenedor>
    </>
  );
}
