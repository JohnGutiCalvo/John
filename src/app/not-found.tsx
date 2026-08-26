import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
      <span aria-hidden className="text-6xl">
        🧭
      </span>
      <h1 className="text-3xl font-extrabold tracking-tight text-texto">
        Esta página no existe
      </h1>
      <p className="text-texto-suave">
        Puede que el anuncio se haya vendido o que el enlace esté mal escrito.
      </p>
      <div className="flex gap-3">
        <Link href="/anuncios" className="boton-primario">
          Ver anuncios
        </Link>
        <Link href="/" className="boton-secundario">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
