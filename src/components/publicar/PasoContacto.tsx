"use client";

import { Campo } from "./Campo";
import { ESTADOS } from "@/lib/ubicaciones";
import type { Errores } from "@/lib/validacion";
import type { Contacto } from "@/lib/types";

export function PasoContacto({
  contacto,
  errores,
  alCambiar,
}: {
  contacto: Partial<Contacto>;
  errores: Errores;
  alCambiar: (cambios: Partial<Contacto>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-texto">¿Cómo te contactan?</h2>
        <p className="mt-1 text-sm text-texto-suave">
          Tu número solo se muestra a quien abre el anuncio. No publicamos tu correo.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo
          id="nombre"
          etiqueta="Nombre o negocio"
          requerido
          error={errores["contacto.nombre"]}
        >
          <input
            id="nombre"
            type="text"
            value={contacto.nombre ?? ""}
            onChange={(e) => alCambiar({ nombre: e.target.value })}
            placeholder="María Pérez / Tienda El Sol"
            className={`campo ${errores["contacto.nombre"] ? "campo-error" : ""}`}
          />
        </Campo>

        <Campo
          id="whatsapp"
          etiqueta="WhatsApp"
          requerido
          error={errores["contacto.whatsapp"]}
          ayuda="Con este número te escriben los interesados."
        >
          <input
            id="whatsapp"
            type="tel"
            inputMode="tel"
            value={contacto.whatsapp ?? ""}
            onChange={(e) => alCambiar({ whatsapp: e.target.value })}
            placeholder="0412-1234567"
            className={`campo ${errores["contacto.whatsapp"] ? "campo-error" : ""}`}
          />
        </Campo>
      </div>

      <Campo
        id="email"
        etiqueta="Correo electrónico"
        error={errores["contacto.email"]}
        ayuda="Opcional. Lo usamos para avisarte cuando tu anuncio esté por vencer."
      >
        <input
          id="email"
          type="email"
          value={contacto.email ?? ""}
          onChange={(e) => alCambiar({ email: e.target.value })}
          placeholder="tucorreo@ejemplo.com"
          className={`campo ${errores["contacto.email"] ? "campo-error" : ""}`}
        />
      </Campo>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo id="estado" etiqueta="Estado" requerido error={errores["contacto.estado"]}>
          <select
            id="estado"
            value={contacto.estado ?? ""}
            onChange={(e) => alCambiar({ estado: e.target.value })}
            className={`campo ${errores["contacto.estado"] ? "campo-error" : ""}`}
          >
            <option value="">Selecciona…</option>
            {ESTADOS.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </Campo>

        <Campo id="ciudad" etiqueta="Ciudad" requerido error={errores["contacto.ciudad"]}>
          <input
            id="ciudad"
            type="text"
            value={contacto.ciudad ?? ""}
            onChange={(e) => alCambiar({ ciudad: e.target.value })}
            placeholder="Maracay"
            className={`campo ${errores["contacto.ciudad"] ? "campo-error" : ""}`}
          />
        </Campo>
      </div>
    </div>
  );
}
