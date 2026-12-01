"use client";

import { Campo } from "./Campo";
import { ESTADOS } from "@/lib/ubicaciones";
import type { Errores } from "@/lib/validacion";
import type { Contacto, TipoVendedor } from "@/lib/types";
import { pct, TARIFAS } from "@/lib/tarifas";

const TIPOS: { valor: TipoVendedor; titulo: string; texto: string }[] = [
  {
    valor: "particular",
    titulo: "Soy particular",
    texto: `Vendés gratis. El comprador paga el pago protegido (${pct(TARIFAS.pagoProtegido)} + US$ ${TARIFAS.pagoProtegidoFijoUsd.toLocaleString("es-AR")}).`,
  },
  {
    valor: "tienda",
    titulo: "Tengo una tienda",
    texto: `Pagás una comisión del ${pct(TARIFAS.comisionTienda)} + IVA por venta. Los primeros ${TARIFAS.diasGratisTienda} días, 0 %.`,
  },
];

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
        <h2 className="text-xl font-bold text-texto">¿Quién vende y cómo te contactan?</h2>
        <p className="mt-1 text-sm text-texto-suave">
          Tu número solo lo ve quien abre el anuncio. No publicamos tu correo.
        </p>
      </div>

      <fieldset>
        <legend className="etiqueta">¿Cómo vendés?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {TIPOS.map((t) => {
            const activo = (contacto.tipo ?? "particular") === t.valor;
            return (
              <button
                key={t.valor}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => alCambiar({ tipo: t.valor })}
                className={`rounded-2xl border p-4 text-left transition ${
                  activo
                    ? "border-marca-500 bg-marca-50 ring-2 ring-marca-500/30 dark:bg-marca-900/30"
                    : "border-borde bg-superficie hover:bg-superficie-2"
                }`}
              >
                <span className="block font-semibold text-texto">{t.titulo}</span>
                <span className="mt-1 block text-xs leading-relaxed text-texto-suave">{t.texto}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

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
          ayuda="Con código de área, sin el 0 ni el 15."
        >
          <input
            id="whatsapp"
            type="tel"
            inputMode="tel"
            value={contacto.whatsapp ?? ""}
            onChange={(e) => alCambiar({ whatsapp: e.target.value })}
            placeholder="11 2345-6789"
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
        <Campo id="estado" etiqueta="Provincia" requerido error={errores["contacto.estado"]}>
          <select
            id="estado"
            value={contacto.estado ?? ""}
            onChange={(e) => alCambiar({ estado: e.target.value })}
            className={`campo ${errores["contacto.estado"] ? "campo-error" : ""}`}
          >
            <option value="">Elegí…</option>
            {ESTADOS.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </Campo>

        <Campo id="ciudad" etiqueta="Ciudad o barrio" requerido error={errores["contacto.ciudad"]}>
          <input
            id="ciudad"
            type="text"
            value={contacto.ciudad ?? ""}
            onChange={(e) => alCambiar({ ciudad: e.target.value })}
            placeholder="Palermo"
            className={`campo ${errores["contacto.ciudad"] ? "campo-error" : ""}`}
          />
        </Campo>
      </div>
    </div>
  );
}
