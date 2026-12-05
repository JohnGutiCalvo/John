import { NextResponse } from "next/server";
import { ErrorBilletera } from "./billetera-tipos";

/** Credenciales de la billetera: `X-Billetera-Id` y `Authorization: Bearer <token>`. */
export function credenciales(peticion: Request): { id: string; token: string } {
  const id = peticion.headers.get("x-billetera-id") ?? "";
  const token = (peticion.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  return { id, token };
}

export async function cuerpo(peticion: Request): Promise<Record<string, unknown>> {
  const datos = await peticion.json().catch(() => ({}));
  return datos && typeof datos === "object" ? (datos as Record<string, unknown>) : {};
}

/** Ejecuta un handler y traduce los errores de negocio a respuestas JSON. */
export async function responder<T>(tarea: () => Promise<T>, status = 200): Promise<NextResponse> {
  try {
    return NextResponse.json(await tarea(), { status, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ErrorBilletera) {
      return NextResponse.json({ error: error.message, codigo: error.codigo }, { status: error.status });
    }
    console.error(error);
    return NextResponse.json({ error: "Algo salió mal. Probá de nuevo." }, { status: 500 });
  }
}
