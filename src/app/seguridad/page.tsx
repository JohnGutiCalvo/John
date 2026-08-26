import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consejos de seguridad",
  description: "Cómo comprar y vender sin sustos en DólarTienda.",
};

const COMPRADORES = [
  "Revisa el artículo en persona y pruébalo antes de pagar.",
  "Reúnete de día, en un lugar público y con gente alrededor.",
  "Desconfía de precios muy por debajo del mercado: suelen ser el anzuelo.",
  "No pagues adelantos ni “apartados” a alguien que no conoces.",
  "Si te piden datos de tu tarjeta o claves del banco, corta la conversación.",
];

const VENDEDORES = [
  "Confirma que el pago esté acreditado antes de entregar el artículo.",
  "Cuidado con las capturas de pantalla: verifica siempre en tu banco.",
  "No compartas tu cédula, dirección exacta ni datos de tu cuenta por chat.",
  "Si vas a domicilio, avísale a alguien de confianza a dónde vas.",
  "Marca el anuncio como vendido para dejar de recibir mensajes.",
];

export default function Seguridad() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
        Consejos de seguridad
      </h1>
      <p className="mt-3 text-texto-suave">
        DólarTienda conecta a compradores y vendedores, pero no participa en el pago ni en
        la entrega. Estas recomendaciones evitan la mayoría de los problemas.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <section className="tarjeta p-6">
          <h2 className="flex items-center gap-2 font-bold text-texto">
            <span aria-hidden>🛒</span> Si estás comprando
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-texto-suave">
            {COMPRADORES.map((consejo) => (
              <li key={consejo} className="flex gap-2">
                <span aria-hidden className="text-marca-600">
                  •
                </span>
                {consejo}
              </li>
            ))}
          </ul>
        </section>

        <section className="tarjeta p-6">
          <h2 className="flex items-center gap-2 font-bold text-texto">
            <span aria-hidden>💵</span> Si estás vendiendo
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-texto-suave">
            {VENDEDORES.map((consejo) => (
              <li key={consejo} className="flex gap-2">
                <span aria-hidden className="text-marca-600">
                  •
                </span>
                {consejo}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="tarjeta mt-8 border-amber-300 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950/30">
        <h2 className="font-bold text-amber-900 dark:text-amber-200">
          Señales de que algo no está bien
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-amber-900/80 dark:text-amber-200/80">
          Te apuran para cerrar, insisten en pagar con transferencias desde el exterior,
          piden que envíes el artículo antes de recibir el dinero o te mandan un enlace
          para “confirmar el pago”. En cualquiera de esos casos, mejor no seguir.
        </p>
      </div>

      <div className="mt-10 text-center">
        <Link href="/publicar" className="boton-primario">
          Publicar con confianza
        </Link>
      </div>
    </div>
  );
}
