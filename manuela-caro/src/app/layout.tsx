import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Encabezado } from "@/components/Encabezado";
import { PieDePagina } from "@/components/PieDePagina";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--fuente-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--fuente-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dra. Manuela A. Caro · Odontología, Ortodoncia y Ortopedia Maxilar",
    template: "%s · Manuela A. Caro Odontología",
  },
  description:
    "Consultorio odontológico de la Dra. Manuela A. Caro, especialista en Ortodoncia y Ortopedia de los Maxilares (UBA). Ortodoncia invisible Invisalign®, brackets, ortopedia funcional, estética dental y odontología general.",
  openGraph: {
    title: "Dra. Manuela A. Caro · Odontología, Ortodoncia y Ortopedia Maxilar",
    description: "Cuidamos tu sonrisa con cercanía y precisión.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primario focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PieDePagina />
      </body>
    </html>
  );
}
