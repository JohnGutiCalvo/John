import { NextResponse } from "next/server";
import { actualizarEstado, eliminarAnuncio, obtenerAnuncio } from "@/lib/db";
import type { EstadoAnuncio } from "@/lib/types";

export const dynamic = "force-dynamic";

type Contexto = { params: Promise<{ id: string }> };

const ESTADOS_VALIDOS: EstadoAnuncio[] = ["activo", "pausado", "vendido"];

export async function GET(_peticion: Request, { params }: Contexto) {
  const { id } = await params;
  const anuncio = await obtenerAnuncio(id);
  if (!anuncio) return NextResponse.json({ error: "Anuncio no encontrado." }, { status: 404 });
  return NextResponse.json(anuncio);
}

export async function PATCH(peticion: Request, { params }: Contexto) {
  const { id } = await params;
  const cuerpo = (await peticion.json().catch(() => ({}))) as {
    ownerToken?: string;
    estado?: EstadoAnuncio;
  };

  if (!cuerpo.ownerToken) {
    return NextResponse.json({ error: "Falta el token del anuncio." }, { status: 401 });
  }
  if (!cuerpo.estado || !ESTADOS_VALIDOS.includes(cuerpo.estado)) {
    return NextResponse.json({ error: "Estado no válido." }, { status: 422 });
  }

  const actualizado = await actualizarEstado(id, cuerpo.ownerToken, cuerpo.estado);
  if (!actualizado) {
    return NextResponse.json({ error: "No autorizado o anuncio inexistente." }, { status: 403 });
  }
  return NextResponse.json(actualizado);
}

export async function DELETE(peticion: Request, { params }: Contexto) {
  const { id } = await params;
  const { searchParams } = new URL(peticion.url);
  const token = searchParams.get("ownerToken");

  if (!token) {
    return NextResponse.json({ error: "Falta el token del anuncio." }, { status: 401 });
  }

  const borrado = await eliminarAnuncio(id, token);
  if (!borrado) {
    return NextResponse.json({ error: "No autorizado o anuncio inexistente." }, { status: 403 });
  }
  return new NextResponse(null, { status: 204 });
}
