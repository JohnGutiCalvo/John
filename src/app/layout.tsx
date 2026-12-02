import type { Metadata, Viewport } from "next";
import { AvisoInstalar } from "@/components/AvisoInstalar";
import { BarraApp } from "@/components/BarraApp";
import { Encabezado } from "@/components/Encabezado";
import { PieDePagina } from "@/components/PieDePagina";
import { RegistrarServiceWorker } from "@/components/RegistrarServiceWorker";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DolarShop · Comprá y vendé en dólares, con pago protegido",
    template: "%s · DolarShop",
  },
  description:
    "La moneda de la tienda es el dólar. Publicá gratis, comprá con el pago protegido y cobrá en dólares digitales.",
  applicationName: "DolarShop",
  appleWebApp: { capable: true, title: "DolarShop", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    title: "DolarShop · Comprá y vendé en dólares, con pago protegido",
    description: "Publicá gratis y cobrá en dólares. Tu plata queda protegida hasta que recibís.",
    type: "website",
    locale: "es_AR",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff8ec" },
    { media: "(prefers-color-scheme: dark)", color: "#121a16" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        {/* Tipografías de la marca, servidas por Google Fonts (uso libre). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-dvh pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-0">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-marca-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PieDePagina />

        <BarraApp />
        <AvisoInstalar />
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
