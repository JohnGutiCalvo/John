import { randomUUID } from "node:crypto";
import type {
  Anuncio,
  AnuncioPublico,
  FiltrosBusqueda,
  NuevoAnuncio,
} from "./types";
import { getPlan } from "./planes";
import { slugify } from "./format";
import { anunciosDeEjemplo } from "./semilla";
import { abrirAlmacen, type Entrada } from "./almacen";

/**
 * Cada anuncio se guarda como un registro propio (`anuncios/<id>`), más un
 * índice `slugs/<slug>` → id. Así publicar, pausar o contar una visita solo
 * reescribe ese anuncio y nunca puede borrar el de otra persona.
 */
const almacen = () => abrirAlmacen("dolarshop");
const claveAnuncio = (id: string) => `anuncios/${id}`;
const claveSlug = (slug: string) => `slugs/${slug}`;
/**
 * v2: catálogo de ejemplo de Argentina. Al pasar a esta versión se retiran los
 * anuncios de ejemplo de la versión anterior (ids `seed-*`) y un anuncio de
 * prueba que quedó publicado durante la verificación del despliegue.
 */
const MARCA_SEMILLA = "meta/sembrado-ar-v2";
const IDS_DE_PRUEBA = new Set(["237b4b37-cbad-4f1d-b4ee-a939022ce76e"]);

async function retirarCatalogoAnterior(): Promise<void> {
  const db = almacen();
  const claves = await db.listar("anuncios/");
  const viejas = claves.filter((clave) => {
    const id = clave.slice("anuncios/".length);
    return id.startsWith("seed-") || IDS_DE_PRUEBA.has(id);
  });
  await Promise.all(
    viejas.map(async (clave) => {
      const entrada = await db.leerJSON<Anuncio>(clave);
      if (entrada) await db.borrar(claveSlug(entrada.datos.slug));
      await db.borrar(clave);
    }),
  );
}

let semillaLista: Promise<void> | null = null;

/** Carga los anuncios de ejemplo una sola vez, aunque varias instancias arranquen a la vez. */
function asegurarSemilla(): Promise<void> {
  semillaLista ??= (async () => {
    const db = almacen();
    if (await db.leerJSON(MARCA_SEMILLA)) return;
    await retirarCatalogoAnterior();
    await Promise.all(
      anunciosDeEjemplo().map(async (anuncio) => {
        await db.escribirJSON(claveAnuncio(anuncio.id), anuncio, { soloSiNuevo: true });
        await db.escribirJSON(claveSlug(anuncio.slug), { id: anuncio.id }, { soloSiNuevo: true });
      }),
    );
    await db.escribirJSON(MARCA_SEMILLA, { en: new Date().toISOString() }, { soloSiNuevo: true });
  })().catch((error) => {
    semillaLista = null;
    throw error;
  });
  return semillaLista;
}

async function leerTodos(): Promise<Anuncio[]> {
  await asegurarSemilla();
  const db = almacen();
  const claves = await db.listar("anuncios/");
  const entradas = await Promise.all(claves.map((clave) => db.leerJSON<Anuncio>(clave)));
  return entradas.filter((e): e is Entrada<Anuncio> => e !== null).map((e) => e.datos);
}

/** Busca por id o por slug y devuelve el anuncio con su etag. */
async function leerUno(idOSlug: string): Promise<Entrada<Anuncio> | null> {
  await asegurarSemilla();
  const db = almacen();
  const directo = await db.leerJSON<Anuncio>(claveAnuncio(idOSlug));
  if (directo) return directo;
  const indice = await db.leerJSON<{ id: string }>(claveSlug(idOSlug));
  return indice ? db.leerJSON<Anuncio>(claveAnuncio(indice.datos.id)) : null;
}

/**
 * Lee, modifica y guarda un anuncio solo si nadie lo cambió entretanto;
 * si hubo un choque, vuelve a intentarlo con la versión nueva.
 */
async function modificar(
  id: string,
  cambio: (anuncio: Anuncio) => boolean,
  intentos = 3,
): Promise<Anuncio | null> {
  for (let i = 0; i < intentos; i++) {
    const entrada = await leerUno(id);
    if (!entrada) return null;
    const anuncio = entrada.datos;
    if (!cambio(anuncio)) return null;
    const guardado = await almacen().escribirJSON(claveAnuncio(anuncio.id), anuncio, {
      soloSiCoincide: entrada.etag,
    });
    if (guardado) return anuncio;
  }
  throw new Error("No se pudo guardar el anuncio: demasiados cambios simultáneos.");
}

export function sinToken(anuncio: Anuncio): AnuncioPublico {
  const { ownerToken: _ownerToken, ...publico } = anuncio;
  void _ownerToken;
  return publico;
}

function estaVigente(anuncio: Anuncio, ahora = Date.now()): boolean {
  return anuncio.estado === "activo" && new Date(anuncio.expiraEn).getTime() > ahora;
}

function puntajeBusqueda(anuncio: Anuncio, termino: string): number {
  const q = termino.toLowerCase();
  const titulo = anuncio.titulo.toLowerCase();
  if (titulo === q) return 100;
  if (titulo.startsWith(q)) return 60;
  if (titulo.includes(q)) return 40;
  if (anuncio.descripcion.toLowerCase().includes(q)) return 15;
  if (anuncio.contacto.ciudad.toLowerCase().includes(q)) return 5;
  return 0;
}

export interface ResultadoBusqueda {
  anuncios: AnuncioPublico[];
  total: number;
  pagina: number;
  porPagina: number;
  paginas: number;
}

export async function buscarAnuncios(filtros: FiltrosBusqueda = {}): Promise<ResultadoBusqueda> {
  const todos = await leerTodos();
  const ahora = Date.now();
  const termino = filtros.q?.trim().toLowerCase();

  let resultados = todos.filter((a) => estaVigente(a, ahora));

  if (filtros.categoria) resultados = resultados.filter((a) => a.categoria === filtros.categoria);
  if (filtros.subcategoria)
    resultados = resultados.filter((a) => a.subcategoria === filtros.subcategoria);
  if (filtros.condicion) resultados = resultados.filter((a) => a.condicion === filtros.condicion);
  if (filtros.estadoGeo)
    resultados = resultados.filter((a) => a.contacto.estado === filtros.estadoGeo);
  if (typeof filtros.min === "number")
    resultados = resultados.filter((a) => a.precioUsd >= filtros.min!);
  if (typeof filtros.max === "number")
    resultados = resultados.filter((a) => a.precioUsd <= filtros.max!);
  if (termino) resultados = resultados.filter((a) => puntajeBusqueda(a, termino) > 0);

  const orden = filtros.orden ?? (termino ? "relevancia" : "recientes");
  const porFecha = (a: Anuncio, b: Anuncio) =>
    new Date(b.creadoEn).getTime() - new Date(a.creadoEn).getTime();

  resultados.sort((a, b) => {
    // Los anuncios pagados siempre suben, sin importar el orden elegido.
    if (a.destacado !== b.destacado) return a.destacado ? -1 : 1;
    switch (orden) {
      case "precio-asc":
        return a.precioUsd - b.precioUsd || porFecha(a, b);
      case "precio-desc":
        return b.precioUsd - a.precioUsd || porFecha(a, b);
      case "relevancia":
        return termino
          ? puntajeBusqueda(b, termino) - puntajeBusqueda(a, termino) || porFecha(a, b)
          : porFecha(a, b);
      default:
        return porFecha(a, b);
    }
  });

  const porPagina = Math.min(Math.max(filtros.porPagina ?? 12, 1), 48);
  const paginas = Math.max(1, Math.ceil(resultados.length / porPagina));
  const pagina = Math.min(Math.max(filtros.pagina ?? 1, 1), paginas);
  const inicio = (pagina - 1) * porPagina;

  return {
    anuncios: resultados.slice(inicio, inicio + porPagina).map(sinToken),
    total: resultados.length,
    pagina,
    porPagina,
    paginas,
  };
}

export async function obtenerAnuncio(id: string): Promise<AnuncioPublico | null> {
  const entrada = await leerUno(id);
  return entrada ? sinToken(entrada.datos) : null;
}

export async function registrarVista(id: string): Promise<void> {
  // Un solo intento: si choca con otra escritura, perder una visita no importa.
  await modificar(
    id,
    (anuncio) => {
      anuncio.vistas += 1;
      return true;
    },
    1,
  ).catch(() => undefined);
}

export async function anunciosDestacados(limite = 8): Promise<AnuncioPublico[]> {
  const { anuncios } = await buscarAnuncios({ porPagina: 48 });
  return anuncios.filter((a) => a.destacado).slice(0, limite);
}

export async function anunciosRecientes(limite = 12): Promise<AnuncioPublico[]> {
  const { anuncios } = await buscarAnuncios({ orden: "recientes", porPagina: limite });
  return anuncios;
}

export async function relacionados(anuncio: AnuncioPublico, limite = 4): Promise<AnuncioPublico[]> {
  const { anuncios } = await buscarAnuncios({ categoria: anuncio.categoria, porPagina: limite + 1 });
  return anuncios.filter((a) => a.id !== anuncio.id).slice(0, limite);
}

export async function conteoPorCategoria(): Promise<Record<string, number>> {
  const todos = await leerTodos();
  const ahora = Date.now();
  return todos.reduce<Record<string, number>>((acc, anuncio) => {
    if (!estaVigente(anuncio, ahora)) return acc;
    acc[anuncio.categoria] = (acc[anuncio.categoria] ?? 0) + 1;
    return acc;
  }, {});
}

export async function crearAnuncio(datos: NuevoAnuncio): Promise<Anuncio> {
  const plan = getPlan(datos.plan);
  const ahora = new Date();
  const expira = new Date(ahora.getTime() + plan.dias * 24 * 60 * 60 * 1000);
  const id = randomUUID();

  const anuncio: Anuncio = {
    id,
    slug: `${slugify(datos.titulo)}-${id.slice(0, 6)}`,
    titulo: datos.titulo.trim(),
    descripcion: datos.descripcion.trim(),
    precioUsd: Number(datos.precioUsd),
    aceptaOfertas: Boolean(datos.aceptaOfertas),
    condicion: datos.condicion,
    categoria: datos.categoria,
    subcategoria: datos.subcategoria,
    fotos: datos.fotos,
    contacto: {
      nombre: datos.contacto.nombre.trim(),
      whatsapp: datos.contacto.whatsapp.trim(),
      email: datos.contacto.email?.trim() || undefined,
      estado: datos.contacto.estado,
      ciudad: datos.contacto.ciudad.trim(),
      tipo: datos.contacto.tipo === "tienda" ? "tienda" : "particular",
    },
    plan: plan.id,
    estado: "activo",
    destacado: plan.destacado,
    vistas: 0,
    creadoEn: ahora.toISOString(),
    expiraEn: expira.toISOString(),
    ownerToken: randomUUID(),
  };

  const db = almacen();
  await db.escribirJSON(claveAnuncio(anuncio.id), anuncio, { soloSiNuevo: true });
  await db.escribirJSON(claveSlug(anuncio.slug), { id: anuncio.id });
  return anuncio;
}

export async function actualizarEstado(
  id: string,
  ownerToken: string,
  estado: Anuncio["estado"],
): Promise<AnuncioPublico | null> {
  const anuncio = await modificar(id, (a) => {
    if (a.ownerToken !== ownerToken) return false;
    a.estado = estado;
    return true;
  });
  return anuncio ? sinToken(anuncio) : null;
}

export async function eliminarAnuncio(id: string, ownerToken: string): Promise<boolean> {
  const entrada = await leerUno(id);
  if (!entrada || entrada.datos.ownerToken !== ownerToken) return false;
  const db = almacen();
  await db.borrar(claveAnuncio(entrada.datos.id));
  await db.borrar(claveSlug(entrada.datos.slug));
  return true;
}
