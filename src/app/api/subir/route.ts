import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  almacenFotos,
  TIPOS_PERMITIDOS,
  urlPublicaDeFoto,
} from "@/lib/almacenamiento-fotos";

export const dynamic = "force-dynamic";

const TAMANO_MAXIMO = 5 * 1024 * 1024; // 5 MB por foto
const MAXIMO_POR_PETICION = 12;

/** Recibe las fotos del anuncio, las guarda en el almacén y devuelve sus URL. */
export async function POST(peticion: Request) {
  const datos = await peticion.formData().catch(() => null);
  if (!datos) {
    return NextResponse.json({ error: "Se esperaba un formulario." }, { status: 400 });
  }

  const archivos = datos.getAll("fotos").filter((v): v is File => v instanceof File);
  if (archivos.length === 0) {
    return NextResponse.json({ error: "No se recibió ninguna foto." }, { status: 400 });
  }
  if (archivos.length > MAXIMO_POR_PETICION) {
    return NextResponse.json(
      { error: `Subí como máximo ${MAXIMO_POR_PETICION} fotos a la vez.` },
      { status: 413 },
    );
  }

  const rutas: string[] = [];
  for (const archivo of archivos) {
    const extension = TIPOS_PERMITIDOS[archivo.type];
    if (!extension) {
      return NextResponse.json(
        { error: `Formato no admitido: ${archivo.type || "desconocido"}.` },
        { status: 415 },
      );
    }
    if (archivo.size > TAMANO_MAXIMO) {
      return NextResponse.json({ error: `“${archivo.name}” pesa más de 5 MB.` }, { status: 413 });
    }

    const nombre = `${randomUUID()}${extension}`;
    await almacenFotos().escribirBinario(nombre, await archivo.arrayBuffer());
    rutas.push(urlPublicaDeFoto(nombre));
  }

  return NextResponse.json({ rutas }, { status: 201 });
}
