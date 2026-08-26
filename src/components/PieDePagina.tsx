import Link from "next/link";
import { CATEGORIAS } from "@/lib/categorias";
import { Logo } from "./Logo";

const AYUDA = [
  { href: "/publicar", texto: "Publicar un anuncio" },
  { href: "/planes", texto: "Planes y precios" },
  { href: "/mis-anuncios", texto: "Administrar mis anuncios" },
  { href: "/seguridad", texto: "Consejos de seguridad" },
];

export function PieDePagina() {
  return (
    <footer className="mt-20 border-t border-borde bg-superficie">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-texto-suave">
            El clasificado en dólares para comprar y vender cerca de ti. Publica en
            minutos, negocia por WhatsApp y cierra el trato donde te quede cómodo.
          </p>
          <Link href="/publicar" className="boton-primario mt-6">
            Publica tu primer anuncio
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
        © {new Date().getFullYear()} DólarTienda · Proyecto de demostración. Los anuncios
        mostrados son ficticios.
      </div>
    </footer>
  );
}
