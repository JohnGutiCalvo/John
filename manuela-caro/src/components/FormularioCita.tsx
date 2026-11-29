"use client";

import { useState } from "react";
import { clinica } from "@/lib/clinica";
import { servicios } from "@/lib/servicios";

// Formulario de solicitud de cita. De momento prepara un mensaje de WhatsApp
// con los datos; más adelante se puede conectar a un correo o a una agenda.
export function FormularioCita() {
  const [aceptado, setAceptado] = useState(false);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const texto = [
      `Hola, me gustaría pedir un turno.`,
      `Nombre: ${d.get("nombre")}`,
      `Teléfono: ${d.get("telefono")}`,
      d.get("servicio") ? `Tratamiento: ${d.get("servicio")}` : "",
      d.get("mensaje") ? `Mensaje: ${d.get("mensaje")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${clinica.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank");
  }

  const campo =
    "mt-1.5 w-full rounded-sm border border-borde bg-superficie px-4 py-3 text-texto outline-none transition-colors focus:border-primario";

  return (
    <form onSubmit={enviar} className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-medium text-texto">
        Nombre y apellido
        <input name="nombre" required className={campo} autoComplete="name" />
      </label>
      <label className="block text-sm font-medium text-texto">
        Teléfono
        <input name="telefono" type="tel" required className={campo} autoComplete="tel" />
      </label>
      <label className="block text-sm font-medium text-texto sm:col-span-2">
        Tratamiento de interés
        <select name="servicio" className={campo} defaultValue="">
          <option value="">Primera consulta / no lo sé</option>
          {servicios.map((s) => (
            <option key={s.slug}>{s.nombre}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-texto sm:col-span-2">
        Mensaje (opcional)
        <textarea name="mensaje" rows={4} className={campo} placeholder="Contanos qué necesitás o tu disponibilidad" />
      </label>
      <label className="flex items-start gap-3 text-sm text-texto-suave sm:col-span-2">
        <input
          type="checkbox"
          required
          checked={aceptado}
          onChange={(e) => setAceptado(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--primario)]"
        />
        <span>Acepto que mis datos, incluida la información de salud que comparta, se usen para gestionar mi turno y se envíen por WhatsApp, según la <a href="/privacidad/" className="underline hover:text-texto">política de privacidad</a> (Ley 25.326).</span>
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-none bg-primario-oscuro px-6 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-primario sm:w-auto"
        >
          Solicitar turno por WhatsApp
        </button>
      </div>
    </form>
  );
}
