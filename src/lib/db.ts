import { promises as fs } from "node:fs";
import path from "node:path";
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

const RUTA_DATOS = path.join(process.cwd(), "data", "anuncios.json");

let escrituraPendiente: Promise<void> = Promise.resolve();

async function leerTodos(): Promise<Anuncio[]> {
  try {
    const crudo = await fs.readFile(RUTA_DATOS, "utf8");
    return JSON.parse(crudo) as Anuncio[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    const semilla = anunciosDeEjemplo();
    await guardarTodos(semilla);
    return semilla;
  }
}

async function guardarTodos(anuncios: Anuncio[]): Promise<void> {
  await fs.mkdir(path.dirname(RUTA_DATOS), { recursive: true });
  await fs.writeFile(RUTA_DATOS, JSON.stringify(anuncios, null, 2), "utf8");
}

/**
 * Serializa las escrituras: dos publicaciones simultáneas no deben pisarse
 * al reescribir el archivo completo.
 */
function enCola<T>(tarea: () => Promise<T>): Promise<T> {
  const resultado = escrituraPendiente.then(tarea, tarea);
  escrituraPendiente = resultado.then(
    () => undefined,
    () => undefined,
  );
  return resultado;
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
  const todos = await leerTodos();
  const encontrado = todos.find((a) => a.id === id || a.slug === id);
  return encontrado ? sinToken(encontrado) : null;
}

export async function registrarVista(id: string): Promise<void> {
  await enCola(async () => {
    const todos = await leerTodos();
    const anuncio = todos.find((a) => a.id === id || a.slug === id);
    if (!anuncio) return;
    anuncio.vistas += 1;
    await guardarTodos(todos);
  });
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
  return enCola(async () => {
    const todos = await leerTodos();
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
      },
      plan: plan.id,
      estado: "activo",
      destacado: plan.destacado,
      vistas: 0,
      creadoEn: ahora.toISOString(),
      expiraEn: expira.toISOString(),
      ownerToken: randomUUID(),
    };

    todos.unshift(anuncio);
    await guardarTodos(todos);
    return anuncio;
  });
}

export async function actualizarEstado(
  id: string,
  ownerToken: string,
  estado: Anuncio["estado"],
): Promise<AnuncioPublico | null> {
  return enCola(async () => {
    const todos = await leerTodos();
    const anuncio = todos.find((a) => a.id === id);
    if (!anuncio || anuncio.ownerToken !== ownerToken) return null;
    anuncio.estado = estado;
    await guardarTodos(todos);
    return sinToken(anuncio);
  });
}

export async function eliminarAnuncio(id: string, ownerToken: string): Promise<boolean> {
  return enCola(async () => {
    const todos = await leerTodos();
    const indice = todos.findIndex((a) => a.id === id);
    if (indice === -1 || todos[indice].ownerToken !== ownerToken) return false;
    todos.splice(indice, 1);
    await guardarTodos(todos);
    return true;
  });
}
