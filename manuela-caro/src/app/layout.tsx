import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/jost/wght.css";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { clinica } from "@/lib/clinica";
import { Encabezado } from "@/components/Encabezado";
import { PieDePagina } from "@/components/PieDePagina";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dramanuelacaro.com.ar"),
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
    <html lang="es" suppressHydrationWarning>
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: clinica.doctora,
              description: "Odontología, ortodoncia y ortopedia maxilar. Proveedora certificada Invisalign®.",
              url: "https://dramanuelacaro.com.ar",
              telephone: clinica.telefono,
              sameAs: clinica.instagram ? [`https://www.instagram.com/${clinica.instagram}/`] : [],
              image: "https://dramanuelacaro.com.ar/dra-manuela-caro-bata.jpg",
              address: { "@type": "PostalAddress", addressLocality: "Ciudad Autónoma de Buenos Aires", addressCountry: "AR" },
            }),
          }}
        />
        <BotonWhatsApp />
      </body>
    </html>
  );
}
