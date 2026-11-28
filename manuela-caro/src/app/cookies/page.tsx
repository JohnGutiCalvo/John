import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Cookies() {
  return (
    <PaginaLegal
      titulo="Política de cookies"
      secciones={[
        {
          h: "¿Qué son las cookies?",
          p: ["Son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu visita."],
        },
        {
          h: "Cookies que usa esta web",
          p: [
            "Actualmente esta web no utiliza cookies de análisis ni de publicidad. Solo guarda en tu navegador una preferencia técnica sin datos personales.",
            "Si en el futuro se añaden herramientas de analítica (por ejemplo, Google Analytics) o un mapa incrustado, se actualizará esta política y se mostrará un aviso para pedir tu consentimiento.",
          ],
        },
        {
          h: "Cómo desactivarlas",
          p: ["Puedes eliminar o bloquear las cookies desde la configuración de tu navegador."],
        },
      ]}
    />
  );
}
