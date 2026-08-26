import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  DIRECTORIO_FOTOS,
  esNombreDeFotoValido,
  TIPO_POR_EXTENSION,
} from "@/lib/almacenamiento-fotos";

type Contexto = { params: Promise<{ nombre: string }> };

/** Sirve una foto subida. El nombre se valida contra un patrón fijo. */
export async function GET(_peticion: Request, { params }: Contexto) {
  const { nombre } = await params;

  if (!esNombreDeFotoValido(nombre)) {
    return new NextResponse("Nombre de archivo no válido", { status: 400 });
  }

  const tipo = TIPO_POR_EXTENSION[path.extname(nombre)];
  if (!tipo) return new NextResponse("Formato no admitido", { status: 415 });

  try {
    const contenido = await fs.readFile(path.join(DIRECTORIO_FOTOS, nombre));
    return new NextResponse(new Uint8Array(contenido), {
      headers: {
        "Content-Type": tipo,
        // El nombre es único e inmutable, así que se puede cachear sin miedo.
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Foto no encontrada", { status: 404 });
  }
}
