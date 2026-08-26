import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  DIRECTORIO_FOTOS,
  TIPOS_PERMITIDOS,
  urlPublicaDeFoto,
} from "@/lib/almacenamiento-fotos";

export const dynamic = "force-dynamic";

const TAMANO_MAXIMO = 5 * 1024 * 1024; // 5 MB por foto
const MAXIMO_POR_PETICION = 12;

/**
 * Recibe las fotos del anuncio, las guarda en disco y devuelve las URL desde
 * las que se sirven. Para un despliegue serverless habría que cambiar el
 * destino por un bucket externo.
 */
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
      { error: `Sube máximo ${MAXIMO_POR_PETICION} fotos a la vez.` },
      { status: 413 },
    );
  }

  await fs.mkdir(DIRECTORIO_FOTOS, { recursive: true });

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
    await fs.writeFile(path.join(DIRECTORIO_FOTOS, nombre), Buffer.from(await archivo.arrayBuffer()));
    rutas.push(urlPublicaDeFoto(nombre));
  }

  return NextResponse.json({ rutas }, { status: 201 });
}
