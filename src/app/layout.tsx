import type { Metadata } from "next";
import { Inter, Rubik_Glitch } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/ui/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const rubikGlitch = Rubik_Glitch({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-rubik-glitch",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PHA Edutech | Aprende para Crear",
  description:
    "PHA Edutech es la academia de programación online en Perú. Cursos de Desarrollo Web, Python y Lógica de Programación con clases en vivo, grabaciones incluidas y certificado. Aprende desde cero con acompañamiento cercano.",
  keywords:
    "PHA Edutech, academia programación perú, cursos programación online perú, aprender python perú, desarrollo web perú, clases programación en vivo, certificado programación, lógica de programación, programar desde cero, tech peru, escuela tecnología perú",
  authors: [{ name: "PHA Edutech", url: "https://phaedutech.dev" }],
  creator: "PHA Edutech",
  publisher: "PHA Edutech",
  metadataBase: new URL("https://phaedutech.dev"),
  alternates: {
    canonical: "https://phaedutech.dev",
  },
  openGraph: {
    title: "PHA Edutech | Aprende Programación desde Cero en Perú",
    description:
      "Academia de programación online en Perú. Clases en vivo, grabaciones incluidas y certificado. Empieza desde cero con PHA Edutech.",
    type: "website",
    url: "https://phaedutech.dev",
    siteName: "PHA Edutech",
    locale: "es_PE",
    images: [
      {
        url: "https://phaedutech.dev/og-image.png",
        width: 1200,
        height: 630,
        alt: "PHA Edutech | Aprende para crear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHA Edutech | Aprende para crear",
    description:
      "Academia de programación online todo desde cero. Clases en vivo, grabaciones incluidas y certificado.",
    images: ["https://phaedutech.dev/og-image.png"],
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
  verification: {
    google: "4lacqTaTvrdtH8bK_YW_aLMwrobT4cJz8Dgl6VKtZjM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${rubikGlitch.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/logo.png" />
        {/* Google Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "PHA Edutech",
              alternateName: ["PHA Edutech", "PHAEdutech"],
              url: "https://phaedutech.dev",
              logo: "https://phaedutech.dev/favicon.png",
              image: "https://phaedutech.dev/og-image.png",
              description:
                "Academia de programación online en Perú. Cursos de Desarrollo Web, Python y Lógica de Programación con clases en vivo, grabaciones incluidas y certificado de participación.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "PE",
                addressLocality: "Perú",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+51-932-927-716",
                contactType: "customer service",
                availableLanguage: "Spanish",
              },
              sameAs: [
                "https://facebook.com/phaedutech",
                "https://instagram.com/pha.edutech",
                "https://tiktok.com/@pha.edutech",
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${rubikGlitch.variable} antialiased`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
