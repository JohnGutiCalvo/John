import type { Metadata } from "next";
import { Contenedor, TituloSeccion } from "@/components/ui";
import { servicios } from "@/lib/servicios";

export const metadata: Metadata = {
  title: "Dejá tu opinión",
  robots: { index: false },
};

const campo =
  "mt-1.5 w-full rounded-sm border border-borde bg-superficie px-4 py-3 text-texto outline-none transition-colors focus:border-primario";

// Formulario gestionado por Netlify Forms: las respuestas llegan al panel de
// Netlify (Forms → «opiniones») y, si se activa, por email.
export default function DejarOpinion() {
  return (
    <Contenedor className="max-w-2xl py-20">
      <TituloSeccion
        etiqueta="Tu experiencia"
        titulo="Dejá tu opinión"
        texto="Gracias por confiar en el consultorio. Tu opinión ayuda a otros pacientes. La revisamos antes de publicarla."
      />
      <form
        name="opiniones"
        method="POST"
        action="/dejar-opinion/gracias/"
        data-netlify="true"
        netlify-honeypot="bot-field"
        className="mt-10 grid gap-5"
      >
        <input type="hidden" name="form-name" value="opiniones" />
        <p className="hidden">
          <label>
            No completar: <input name="bot-field" />
          </label>
        </p>
        <label className="block text-sm font-medium text-texto">
          Nombre y apellido
          <input name="nombre" required className={campo} autoComplete="name" />
          <span className="mt-1 block text-xs font-normal text-texto-suave">
            Si se publica, solo se mostrará tu nombre y la inicial del apellido.
          </span>
        </label>
        <label className="block text-sm font-medium text-texto">
          Tratamiento
          <select name="tratamiento" className={campo} defaultValue="">
            <option value="">Prefiero no indicarlo</option>
            {servicios.map((s) => (
              <option key={s.slug}>{s.nombre}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-texto">
          Tu opinión
          <textarea name="opinion" required rows={5} maxLength={600} className={campo} />
        </label>
        <label className="flex items-start gap-3 text-sm text-texto-suave">
          <input type="checkbox" name="autorizacion" value="si" required className="mt-1 h-4 w-4 accent-[var(--primario)]" />
          <span>
            Autorizo a publicar mi opinión en esta web con mi nombre e inicial del apellido, según la{" "}
            <a href="/privacidad/" className="underline hover:text-texto">política de privacidad</a> (Ley 25.326). Puedo
            pedir que se retire en cualquier momento.
          </span>
        </label>
        <div>
          <button
            type="submit"
            className="w-full rounded-none bg-primario-oscuro px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-primario sm:w-auto"
          >
            Enviar opinión
          </button>
        </div>
      </form>
    </Contenedor>
  );
}
