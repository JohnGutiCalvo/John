import { crearCobro } from "@/lib/billetera";
import { credenciales, cuerpo, responder } from "@/lib/billetera-api";

export const dynamic = "force-dynamic";

/** Crea un cobro con monto fijo: `{ centavos, concepto? }`. Su id va en el QR. */
export async function POST(peticion: Request) {
  const { id, token } = credenciales(peticion);
  const datos = await cuerpo(peticion);
  return responder(() => crearCobro(id, token, datos), 201);
}
