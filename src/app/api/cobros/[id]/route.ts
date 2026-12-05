import { obtenerCobro } from "@/lib/billetera";
import { responder } from "@/lib/billetera-api";
import { ErrorBilletera } from "@/lib/billetera-tipos";

export const dynamic = "force-dynamic";

type Contexto = { params: Promise<{ id: string }> };

/** Datos públicos del cobro: monto, a quién y si ya se pagó. */
export async function GET(_peticion: Request, { params }: Contexto) {
  const { id } = await params;
  return responder(async () => {
    const cobro = await obtenerCobro(id);
    if (!cobro) throw new ErrorBilletera("no-encontrado", "Ese cobro no existe.");
    return cobro;
  });
}
