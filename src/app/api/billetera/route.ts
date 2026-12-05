import { crearBilletera, obtenerBilletera } from "@/lib/billetera";
import { credenciales, cuerpo, responder } from "@/lib/billetera-api";

export const dynamic = "force-dynamic";

/** Saldo y movimientos de la billetera propia. */
export async function GET(peticion: Request) {
  const { id, token } = credenciales(peticion);
  return responder(() => obtenerBilletera(id, token));
}

/** Crea una billetera nueva. Devuelve el token una sola vez. */
export async function POST(peticion: Request) {
  const datos = await cuerpo(peticion);
  return responder(() => crearBilletera(datos.nombre), 201);
}
