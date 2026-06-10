import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "P.H.A EduTech | Aprende Programación desde Cero en Perú",
  description:
    "P.H.A EduTech es la academia de programación online en Perú. Cursos de Desarrollo Web, Python y Lógica de Programación con clases en vivo, grabaciones incluidas y certificado. Aprende desde cero con acompañamiento cercano.",
  keywords:
    "P.H.A EduTech, PHA EduTech, academia programación perú, cursos programación online perú, aprender python perú, desarrollo web perú, clases programación en vivo, certificado programación, lógica de programación, programar desde cero, tech peru, escuela tecnología perú",
  authors: [{ name: "P.H.A EduTech", url: "https://phaedutech.com" }],
  creator: "P.H.A EduTech",
  publisher: "P.H.A EduTech",
  metadataBase: new URL("https://phaedutech.com"),
  alternates: {
    canonical: "https://phaedutech.com",
  },
  openGraph: {
    title: "P.H.A EduTech | Aprende Programación desde Cero en Perú",
    description:
      "Academia de programación online en Perú. Clases en vivo, grabaciones incluidas y certificado. Empieza desde cero con P.H.A EduTech.",
    type: "website",
    url: "https://phaedutech.com",
    siteName: "P.H.A EduTech",
    locale: "es_PE",
    images: [
      {
        url: "https://phaedutech.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "P.H.A EduTech - Academia de Programación en Perú",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "P.H.A EduTech | Aprende Programación desde Cero en Perú",
    description:
      "Academia de programación online en Perú. Clases en vivo, grabaciones incluidas y certificado.",
    images: ["https://phaedutech.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceMono.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "P.H.A EduTech",
              "alternateName": ["PHA EduTech", "PHAEduTech"],
              "url": "https://phaedutech.com",
              "logo": "https://phaedutech.com/favicon.png",
              "image": "https://phaedutech.com/og-image.png",
              "description": "Academia de programación online en Perú. Cursos de Desarrollo Web, Python y Lógica de Programación con clases en vivo, grabaciones incluidas y certificado de participación.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "PE",
                "addressLocality": "Perú"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+51-932-927-716",
                "contactType": "customer service",
                "availableLanguage": "Spanish"
              },
              "sameAs": [
                "https://facebook.com/phaedutech",
                "https://instagram.com/pha.edutech",
                "https://tiktok.com/@pha.edutech"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Cursos de Programación",
                "itemListElement": [
                  {
                    "@type": "Course",
                    "name": "Desarrollo Web Moderno con IA",
                    "description": "Aprende HTML, Tailwind, JavaScript e IA para crear sitios web modernos.",
                    "provider": { "@type": "Organization", "name": "P.H.A EduTech" },
                    "offers": { "@type": "Offer", "price": "99", "priceCurrency": "PEN" }
                  },
                  {
                    "@type": "Course",
                    "name": "Python Fundamentals",
                    "description": "Domina Python desde la sintaxis básica hasta proyectos funcionales.",
                    "provider": { "@type": "Organization", "name": "P.H.A EduTech" },
                    "offers": { "@type": "Offer", "price": "99", "priceCurrency": "PEN" }
                  },
                  {
                    "@type": "Course",
                    "name": "Lógica de Programación",
                    "description": "Aprende a pensar como programador desde cero con pseudocódigo y diagramas.",
                    "provider": { "@type": "Organization", "name": "P.H.A EduTech" },
                    "offers": { "@type": "Offer", "price": "99", "priceCurrency": "PEN" }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className="bg-[#0A0A0A] text-white antialiased min-h-full">
        {children}
      </body>
    </html>
  );
}
