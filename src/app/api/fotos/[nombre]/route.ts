import path from "node:path";
import { NextResponse } from "next/server";
import {
  almacenFotos,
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

  const contenido = await almacenFotos().leerBinario(nombre);
  if (contenido === null) return new NextResponse("Foto no encontrada", { status: 404 });
  return new NextResponse(new Uint8Array(contenido), {
    headers: {
      "Content-Type": tipo,
      // El nombre es único e inmutable, así que se puede cachear sin miedo.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
