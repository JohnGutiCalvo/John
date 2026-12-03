import { SITIO } from './config';
import type { TipoVendedor } from './tarifas';

/** Lo mismo que devuelve /api/anuncios en la web. */
export interface Anuncio {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  precioUsd: number;
  aceptaOfertas: boolean;
  condicion: string;
  categoria: string;
  subcategoria?: string;
  fotos: string[];
  contacto: {
    nombre: string;
    whatsapp: string;
    estado: string;
    ciudad: string;
    tipo?: TipoVendedor;
  };
  plan: string;
  estado: 'activo' | 'pausado' | 'vendido';
  destacado: boolean;
  vistas: number;
  creadoEn: string;
}

export interface Resultado {
  anuncios: Anuncio[];
  total: number;
  pagina: number;
  paginas: number;
}

export interface Filtros {
  q?: string;
  categoria?: string;
  orden?: 'recientes' | 'precio-asc' | 'precio-desc';
  pagina?: number;
  porPagina?: number;
}

/** Convierte "/muestras/x.svg" en una dirección completa. */
export function urlFoto(ruta: string | undefined): string | undefined {
  if (!ruta) return undefined;
  return ruta.startsWith('http') ? ruta : `${SITIO}${ruta}`;
}

export async function buscarAnuncios(filtros: Filtros = {}): Promise<Resultado> {
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor !== undefined && valor !== '') params.set(clave, String(valor));
  }
  const res = await fetch(`${SITIO}/api/anuncios?${params}`);
  if (!res.ok) throw new Error('No pudimos cargar los anuncios.');
  return res.json();
}

export async function obtenerAnuncio(id: string): Promise<Anuncio> {
  const res = await fetch(`${SITIO}/api/anuncios/${encodeURIComponent(id)}`);
  if (res.status === 404) throw new Error('Este anuncio ya no está disponible.');
  if (!res.ok) throw new Error('No pudimos cargar el anuncio.');
  return res.json();
}
