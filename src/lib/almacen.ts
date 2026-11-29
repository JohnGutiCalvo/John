import { promises as fs } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";

/**
 * Almacén clave-valor mínimo con dos implementaciones:
 *
 * - En Netlify usa Netlify Blobs: el sistema de archivos de las funciones es
 *   de solo lectura y efímero, así que nada escrito en disco sobreviviría.
 * - En local (`next dev` / `next start`) usa archivos dentro de `data/`.
 *
 * Las escrituras condicionales (`soloSiNuevo`, `soloSiCoincide`) evitan que
 * dos peticiones simultáneas se pisen al editar el mismo anuncio.
 */

export interface Entrada<T> {
  datos: T;
  etag: string;
}

export interface OpcionesEscritura {
  soloSiNuevo?: boolean;
  soloSiCoincide?: string;
}

export interface Almacen {
  listar(prefijo: string): Promise<string[]>;
  leerJSON<T>(clave: string): Promise<Entrada<T> | null>;
  escribirJSON(clave: string, valor: unknown, opciones?: OpcionesEscritura): Promise<boolean>;
  leerBinario(clave: string): Promise<ArrayBuffer | null>;
  escribirBinario(clave: string, valor: ArrayBuffer): Promise<void>;
  borrar(clave: string): Promise<void>;
}

export function usaNetlifyBlobs(): boolean {
  return Boolean(
    process.env.ALMACENAMIENTO === "blobs" ||
      process.env.NETLIFY_BLOBS_CONTEXT ||
      process.env.NETLIFY === "true",
  );
}

function almacenBlobs(nombre: string): Almacen {
  // Consistencia fuerte: al pausar o borrar un anuncio, el cambio se ve al instante.
  const store = getStore({ name: nombre, consistency: "strong" });

  /**
   * En el runtime de Next.js en Netlify, pedir una clave que no existe se
   * queda colgado hasta que la función agota su tiempo (en vez de devolver
   * null). Por eso antes de leer comprobamos con `list`, que sí responde.
   */
  async function existe(clave: string): Promise<boolean> {
    const { blobs } = await store.list({ prefix: clave });
    return blobs.some((b) => b.key === clave);
  }

  return {
    async listar(prefijo) {
      const { blobs } = await store.list({ prefix: prefijo });
      return blobs.map((b) => b.key);
    },
    async leerJSON<T>(clave: string) {
      if (!(await existe(clave))) return null;
      const entrada = await store.getWithMetadata(clave, { type: "json" });
      if (entrada === null) return null;
      return { datos: entrada.data as T, etag: entrada.etag ?? "" };
    },
    async escribirJSON(clave, valor, opciones = {}) {
      const condicion = opciones.soloSiNuevo
        ? { onlyIfNew: true as const }
        : opciones.soloSiCoincide
          ? { onlyIfMatch: opciones.soloSiCoincide }
          : {};
      const { modified } = await store.setJSON(clave, valor, condicion);
      return modified;
    },
    async leerBinario(clave) {
      if (!(await existe(clave))) return null;
      return store.get(clave, { type: "arrayBuffer" });
    },
    async escribirBinario(clave, valor) {
      await store.set(clave, valor);
    },
    async borrar(clave) {
      await store.delete(clave);
    },
  };
}

function almacenArchivos(nombre: string): Almacen {
  const raiz = path.join(process.cwd(), "data", nombre);
  const ruta = (clave: string) => path.join(raiz, ...clave.split("/"));
  const etagDe = (contenido: string) => createHash("sha1").update(contenido).digest("hex");

  // Serializa las escrituras de este proceso para que las condiciones sean atómicas.
  let cola: Promise<unknown> = Promise.resolve();
  const enCola = <T>(tarea: () => Promise<T>): Promise<T> => {
    const resultado = cola.then(tarea, tarea);
    cola = resultado.catch(() => undefined);
    return resultado;
  };

  async function leerTexto(clave: string): Promise<string | null> {
    try {
      return await fs.readFile(ruta(clave), "utf8");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  }

  return {
    async listar(prefijo) {
      const dir = ruta(prefijo.replace(/\/$/, ""));
      try {
        const nombres = await fs.readdir(dir);
        return nombres.filter((n) => !n.startsWith(".")).map((n) => `${prefijo}${n}`);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
        throw error;
      }
    },
    async leerJSON<T>(clave: string) {
      const texto = await leerTexto(clave);
      if (texto === null) return null;
      return { datos: JSON.parse(texto) as T, etag: etagDe(texto) };
    },
    escribirJSON(clave, valor, opciones = {}) {
      return enCola(async () => {
        const actual = await leerTexto(clave);
        if (opciones.soloSiNuevo && actual !== null) return false;
        if (opciones.soloSiCoincide && (actual === null || etagDe(actual) !== opciones.soloSiCoincide))
          return false;
        await fs.mkdir(path.dirname(ruta(clave)), { recursive: true });
        await fs.writeFile(ruta(clave), JSON.stringify(valor), "utf8");
        return true;
      });
    },
    async leerBinario(clave) {
      try {
        const buffer = await fs.readFile(ruta(clave));
        return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
        throw error;
      }
    },
    async escribirBinario(clave, valor) {
      await fs.mkdir(path.dirname(ruta(clave)), { recursive: true });
      await fs.writeFile(ruta(clave), Buffer.from(valor));
    },
    async borrar(clave) {
      await enCola(() => fs.rm(ruta(clave), { force: true }));
    },
  };
}

const cache = new Map<string, Almacen>();

export function abrirAlmacen(nombre: string): Almacen {
  let almacen = cache.get(nombre);
  if (!almacen) {
    almacen = usaNetlifyBlobs() ? almacenBlobs(nombre) : almacenArchivos(nombre);
    cache.set(nombre, almacen);
  }
  return almacen;
}
