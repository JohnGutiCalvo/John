import { cargarSaldo } from "@/lib/billetera";
import { credenciales, cuerpo, responder } from "@/lib/billetera-api";

export const dynamic = "force-dynamic";

/** Carga de saldo de demostración (no mueve dinero real). */
export async function POST(peticion: Request) {
  const { id, token } = credenciales(peticion);
  const datos = await cuerpo(peticion);
  return responder(() => cargarSaldo(id, token, datos.centavos));
}
