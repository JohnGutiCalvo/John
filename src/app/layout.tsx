import type { Metadata, Viewport } from "next";
import { BotonPublicarFlotante } from "@/components/BotonPublicarFlotante";
import { Encabezado } from "@/components/Encabezado";
import { PieDePagina } from "@/components/PieDePagina";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DólarTienda · Clasificados en dólares",
    template: "%s · DólarTienda",
  },
  description:
    "Compra y vende en dólares cerca de ti. Publica tu anuncio gratis en minutos y negocia directo por WhatsApp.",
  applicationName: "DólarTienda",
  openGraph: {
    title: "DólarTienda · Clasificados en dólares",
    description: "Publica tu anuncio gratis y véndelo en dólares.",
    type: "website",
    locale: "es_VE",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh pb-20 sm:pb-0">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-marca-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PieDePagina />

        <BotonPublicarFlotante />
      </body>
    </html>
  );
}
