import { enviarAAlias } from "@/lib/billetera";
import { credenciales, cuerpo, responder } from "@/lib/billetera-api";

export const dynamic = "force-dynamic";

/** Pago a un alias (QR estático): `{ alias, centavos, concepto? }`. */
export async function POST(peticion: Request) {
  const { id, token } = credenciales(peticion);
  const datos = await cuerpo(peticion);
  return responder(() => enviarAAlias(id, token, datos));
}
