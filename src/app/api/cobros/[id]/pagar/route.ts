import { pagarCobro } from "@/lib/billetera";
import { credenciales, responder } from "@/lib/billetera-api";

export const dynamic = "force-dynamic";

type Contexto = { params: Promise<{ id: string }> };

export async function POST(peticion: Request, { params }: Contexto) {
  const { id: cobroId } = await params;
  const { id, token } = credenciales(peticion);
  return responder(() => pagarCobro(cobroId, id, token));
}
