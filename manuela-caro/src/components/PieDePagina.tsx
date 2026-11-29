import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { IconoInstagram } from "./IconoInstagram";
import { servicios } from "@/lib/servicios";
import { enlaces } from "@/lib/navegacion";
import { Logo } from "./Logo";

export function PieDePagina() {
  return (
    <footer className="mt-24 border-t border-borde bg-fondo-alt">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-texto-suave">
            {clinica.doctora}
            <br />
            {clinica.tituloProfesional}
            <br />
            {clinica.matricula}
          </p>
        </div>

        <div>
          <h3 className="font-sans text-xs font-normal uppercase tracking-widest text-primario">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="text-texto-suave hover:text-texto">
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-normal uppercase tracking-widest text-primario">
            Servicios destacados
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {servicios
              .filter((s) => s.destacado)
              .slice(0, 5)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className="text-texto-suave hover:text-texto">
                    {s.nombre}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-normal uppercase tracking-widest text-primario">
            Contacto
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-texto-suave">
            <li>Consultorio en CABA</li>
            <li>
              <a href={`tel:${clinica.telefono.replace(/\s/g, "")}`} className="hover:text-texto">
                {clinica.telefono}
              </a>
            </li>
            {clinica.instagram && (
              <li>
                <a
                  href={`https://www.instagram.com/${clinica.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-texto"
                >
                  <IconoInstagram className="h-4 w-4" />@{clinica.instagram}
                </a>
              </li>
            )}
            {clinica.email && (
              <li>
                <a href={`mailto:${clinica.email}`} className="hover:text-texto">
                  {clinica.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-borde">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-texto-suave sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {clinica.doctora}. Todos los derechos reservados.</p>
          <p className="flex gap-4">
            <Link href="/dejar-opinion/" className="hover:text-texto">Dejá tu opinión</Link>
            <Link href="/aviso-legal" className="hover:text-texto">Aviso legal</Link>
            <Link href="/privacidad" className="hover:text-texto">Privacidad</Link>
            <Link href="/cookies" className="hover:text-texto">Cookies</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
