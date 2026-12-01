export type Condicion = "nuevo" | "como-nuevo" | "usado" | "para-repuesto";

export type PlanId = "gratis" | "destacado" | "premium";

export type EstadoAnuncio = "activo" | "pausado" | "vendido";

export type TipoVendedor = "particular" | "tienda";

export interface Contacto {
  nombre: string;
  whatsapp: string;
  email?: string;
  estado: string;
  ciudad: string;
  /** Particular (P2P, el comprador paga el pago protegido) o tienda (paga comisión). */
  tipo?: TipoVendedor;
}

export interface Anuncio {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  precioUsd: number;
  aceptaOfertas: boolean;
  condicion: Condicion;
  categoria: string;
  subcategoria?: string;
  fotos: string[];
  contacto: Contacto;
  plan: PlanId;
  estado: EstadoAnuncio;
  destacado: boolean;
  vistas: number;
  creadoEn: string;
  expiraEn: string;
  /** Secreto que el navegador guarda para poder administrar el anuncio luego. */
  ownerToken: string;
}

/** Anuncio tal como se expone en la API pública (sin el token del dueño). */
export type AnuncioPublico = Omit<Anuncio, "ownerToken">;

export interface NuevoAnuncio {
  titulo: string;
  descripcion: string;
  precioUsd: number;
  aceptaOfertas: boolean;
  condicion: Condicion;
  categoria: string;
  subcategoria?: string;
  fotos: string[];
  contacto: Contacto;
  plan: PlanId;
}

export interface FiltrosBusqueda {
  q?: string;
  categoria?: string;
  subcategoria?: string;
  condicion?: Condicion;
  estadoGeo?: string;
  min?: number;
  max?: number;
  orden?: "recientes" | "precio-asc" | "precio-desc" | "relevancia";
  pagina?: number;
  porPagina?: number;
}
