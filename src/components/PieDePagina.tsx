import Link from "next/link";
import { CATEGORIAS } from "@/lib/categorias";
import { Logo } from "./Logo";

const AYUDA = [
  { href: "/publicar", texto: "Publicar un anuncio" },
  { href: "/planes", texto: "Precios y comisiones" },
  { href: "/tiendas", texto: "Vender con tu tienda" },
  { href: "/seguridad", texto: "Cómo funciona el pago protegido" },
  { href: "/mis-anuncios", texto: "Administrar mis anuncios" },
  { href: "/app", texto: "Descargá la app" },
];

export function PieDePagina() {
  return (
    <footer className="mt-20 border-t border-borde bg-superficie">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-texto-suave">
            La tienda donde la moneda es el dólar. Publicá gratis, comprá con el pago
            protegido y cobrá en dólares digitales, desde donde estés.
          </p>
          <Link href="/publicar" className="boton-primario mt-6">
            Publicá tu primer anuncio
          </Link>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-texto">Categorías</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {CATEGORIAS.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/anuncios?categoria=${c.slug}`}
                  className="text-texto-suave transition hover:text-marca-600"
                >
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-texto">Ayuda</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {AYUDA.map((enlace) => (
              <li key={enlace.href}>
                <Link href={enlace.href} className="text-texto-suave transition hover:text-marca-600">
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-borde px-4 py-6 text-center text-xs text-texto-suave sm:px-6">
        © {new Date().getFullYear()} DolarShop · Versión de demostración: los anuncios son
        ficticios y todavía no se procesan pagos. La liquidación en dólares digitales la
        realizará un PSAV registrado ante la CNV.
      </div>
    </footer>
  );
}
