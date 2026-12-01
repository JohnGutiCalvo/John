import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cómo funciona el pago protegido",
  description:
    "Tu plata queda guardada hasta que recibís. Si no llega o no es lo que se describió, te la devolvemos.",
};

const PASOS = [
  { titulo: "Pagás en DolarShop", texto: "En pesos, con tu billetera o en dólares digitales. La plata queda guardada: el vendedor todavía no la recibe." },
  { titulo: "El vendedor despacha", texto: "Envía con seguimiento. Si la entrega es en mano, al recibir le das un código de la app." },
  { titulo: "Recibís y revisás", texto: "Tenés un plazo para reclamar si no llegó o no es lo que se describió." },
  { titulo: "El vendedor cobra", texto: "Cuando confirmás o vence el plazo sin reclamo, liberamos el pago en dólares digitales." },
];

const PLAZOS = [
  { quien: "Compra a un particular", plazo: "72 horas desde la entrega", porque: "Podés reclamar si no llegó o no es lo que se describió." },
  { quien: "Compra a una tienda", plazo: "10 días corridos para arrepentirte", porque: "Es tu derecho por la Ley de Defensa del Consumidor. La devolución la paga la tienda." },
  { quien: "Compra mayorista", plazo: "Según lo acordado", porque: "Entre empresas rige el contrato: entrega e inspección o pago por hitos." },
];

const CONSEJOS = [
  "Pagá siempre dentro de DolarShop: si pagás por fuera, la compra no queda protegida.",
  "Nunca transfieras a un CBU, alias o billetera que te pasen por chat.",
  "En entregas en mano, no des tu código hasta tener el producto y haberlo revisado.",
  "Si un precio es demasiado bueno para ser cierto, desconfiá.",
  "DolarShop nunca te va a pedir claves ni códigos por WhatsApp o por correo.",
];

export default function PagoProtegido() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-texto sm:text-4xl">
        Cómo funciona el pago protegido
      </h1>
      <p className="mt-3 max-w-2xl text-texto-suave">
        Tu plata queda guardada hasta que recibís. Si no llega o no es lo que se describió, te
        la devolvemos. El pago lo procesa un proveedor de pagos registrado ante el BCRA; nunca
        pasa por una cuenta bancaria nuestra.
      </p>

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map((paso, i) => (
          <li key={paso.titulo} className="tarjeta p-5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-marca-600 font-bold text-white">
              {i + 1}
            </span>
            <h2 className="mt-3 font-bold text-texto">{paso.titulo}</h2>
            <p className="mt-1 text-sm leading-relaxed text-texto-suave">{paso.texto}</p>
          </li>
        ))}
      </ol>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-texto">¿Cuánto tiempo tenés para reclamar?</h2>
        <div className="tarjeta mt-5 divide-y divide-borde">
          {PLAZOS.map((p) => (
            <div key={p.quien} className="grid gap-1 p-5 sm:grid-cols-[200px_220px_1fr] sm:gap-4">
              <p className="font-semibold text-texto">{p.quien}</p>
              <p className="font-display font-bold text-marca-700 dark:text-marca-400">{p.plazo}</p>
              <p className="text-sm text-texto-suave">{p.porque}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="tarjeta p-6">
          <h2 className="font-bold text-texto">Si algo sale mal</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-texto-suave">
            <li>Abrís un reclamo desde la orden, con fotos. El pago se congela.</li>
            <li>Tienen 48 horas para arreglarlo entre ustedes desde el chat de la orden.</li>
            <li>Si no hay acuerdo, decidimos nosotros en 3 días hábiles revisando las pruebas.</li>
            <li>Si te corresponde, te devolvemos la plata primero.</li>
          </ol>
        </div>
        <div className="tarjeta p-6">
          <h2 className="font-bold text-texto">Para comprar sin sustos</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-texto-suave">
            {CONSEJOS.map((c) => (
              <li key={c} className="flex gap-2">
                <span aria-hidden className="text-marca-600">
                  •
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/anuncios" className="boton-primario">
          Explorar anuncios
        </Link>
        <Link href="/planes" className="boton-secundario">
          Ver precios
        </Link>
      </div>
    </div>
  );
}
