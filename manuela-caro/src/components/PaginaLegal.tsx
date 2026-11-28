import { Contenedor, Etiqueta } from "./ui";

export function PaginaLegal({
  titulo,
  secciones,
}: {
  titulo: string;
  secciones: { h: string; p: string[] }[];
}) {
  return (
    <Contenedor className="max-w-3xl py-20">
      <Etiqueta>Información legal</Etiqueta>
      <h1 className="mt-5 text-5xl font-light text-texto">{titulo}</h1>
      <p className="mt-4 rounded-sm border border-dashed border-acento/60 bg-acento/5 p-4 text-sm text-texto-suave">
        Texto modelo: conviene que lo revise un abogado o contador y completar los datos entre corchetes antes de publicar.
      </p>
      <div className="mt-10 space-y-10">
        {secciones.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl text-texto">{s.h}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-texto-suave">
              {s.p.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Contenedor>
  );
}
