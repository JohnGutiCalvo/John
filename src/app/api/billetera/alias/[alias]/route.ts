import { billeteraPorAlias } from "@/lib/billetera";
import { responder } from "@/lib/billetera-api";
import { ErrorBilletera } from "@/lib/billetera-tipos";

export const dynamic = "force-dynamic";

type Contexto = { params: Promise<{ alias: string }> };

/** Nombre público de una billetera, para confirmar a quién se le paga. */
export async function GET(_peticion: Request, { params }: Contexto) {
  const { alias } = await params;
  return responder(async () => {
    const billetera = await billeteraPorAlias(decodeURIComponent(alias));
    if (!billetera) throw new ErrorBilletera("no-encontrado", "No encontramos ese alias.");
    return billetera;
  });
}
