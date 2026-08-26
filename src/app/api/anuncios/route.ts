import { NextResponse } from "next/server";
import { buscarAnuncios, crearAnuncio } from "@/lib/db";
import { validarAnuncio } from "@/lib/validacion";
import type { Condicion, FiltrosBusqueda, NuevoAnuncio, PlanId } from "@/lib/types";

export const dynamic = "force-dynamic";

function numeroDe(valor: string | null): number | undefined {
  if (valor === null || valor.trim() === "") return undefined;
  const n = Number(valor);
  return Number.isFinite(n) ? n : undefined;
}

export async function GET(peticion: Request) {
  const { searchParams } = new URL(peticion.url);

  const filtros: FiltrosBusqueda = {
    q: searchParams.get("q") ?? undefined,
    categoria: searchParams.get("categoria") ?? undefined,
    subcategoria: searchParams.get("subcategoria") ?? undefined,
    condicion: (searchParams.get("condicion") as Condicion | null) ?? undefined,
    estadoGeo: searchParams.get("estadoGeo") ?? undefined,
    min: numeroDe(searchParams.get("min")),
    max: numeroDe(searchParams.get("max")),
    orden: (searchParams.get("orden") as FiltrosBusqueda["orden"]) ?? undefined,
    pagina: numeroDe(searchParams.get("pagina")),
    porPagina: numeroDe(searchParams.get("porPagina")),
  };

  return NextResponse.json(await buscarAnuncios(filtros));
}

export async function POST(peticion: Request) {
  let cuerpo: Partial<NuevoAnuncio>;
  try {
    cuerpo = (await peticion.json()) as Partial<NuevoAnuncio>;
  } catch {
    return NextResponse.json({ error: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  const errores = validarAnuncio(cuerpo);
  if (Object.keys(errores).length > 0) {
    return NextResponse.json({ errores }, { status: 422 });
  }

  const anuncio = await crearAnuncio({
    titulo: cuerpo.titulo!,
    descripcion: cuerpo.descripcion!,
    precioUsd: Number(cuerpo.precioUsd),
    aceptaOfertas: Boolean(cuerpo.aceptaOfertas),
    condicion: cuerpo.condicion as Condicion,
    categoria: cuerpo.categoria!,
    subcategoria: cuerpo.subcategoria,
    fotos: cuerpo.fotos!,
    contacto: cuerpo.contacto!,
    plan: (cuerpo.plan ?? "gratis") as PlanId,
  });

  // El token vuelve una sola vez: el navegador lo guarda para administrar el anuncio.
  return NextResponse.json(
    { id: anuncio.id, slug: anuncio.slug, ownerToken: anuncio.ownerToken, anuncio },
    { status: 201 },
  );
}
