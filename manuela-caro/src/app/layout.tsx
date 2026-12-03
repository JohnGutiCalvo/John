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
    default: "Ortodoncista en CABA · Invisalign® · Dra. Manuela A. Caro",
    template: "%s | Dra. Manuela A. Caro · Ortodoncia en CABA",
  },
  description:
    "Dra. Manuela A. Caro, odontóloga especialista en Ortodoncia y Ortopedia de los Maxilares (UBA) en CABA. Ortodoncia invisible Invisalign®, brackets, ortodoncia infantil, placas para bruxismo y odontología general. Pedí tu turno por WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dra. Manuela A. Caro · Ortodoncista en CABA",
    description: "Odontología, ortodoncia y ortopedia maxilar. Proveedora certificada Invisalign®. Pedí tu turno.",
    url: "https://dramanuelacaro.com.ar",
    siteName: "Dra. Manuela A. Caro",
    type: "website",
    locale: "es_AR",
    images: [{ url: "/dra-manuela-caro-bata.jpg", width: 940, height: 1254, alt: "Dra. Manuela A. Caro" }],
  },
  twitter: { card: "summary_large_image" },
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
              address: { "@type": "PostalAddress", addressLocality: "Ciudad Autónoma de Buenos Aires", addressRegion: "CABA", addressCountry: "AR" },
              areaServed: { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
              knowsAbout: ["Ortodoncia", "Invisalign", "Ortopedia funcional de los maxilares", "Ortodoncia infantil", "Bruxismo", "Blanqueamiento dental"],
            }),
          }}
        />
        <BotonWhatsApp />
      </body>
    </html>
  );
}
