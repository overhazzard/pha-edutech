import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "P.H.A EduTech | Programación desde cero",
  description:
    "Escuela de tecnología online en Perú. Cursos de programación desde cero con clases en vivo, grabaciones y certificado.",
  keywords:
    "cursos programación perú, aprender python, desarrollo web, java, tecnología online, certificado programación, pseint, clases en vivo programación, academia tecnología peru, aprender a programar desde cero, cursos tech online, educación tecnológica peru",
  openGraph: {
    title: "P.H.A EduTech | Programación desde cero",
    description:
      "Clases en vivo, grabaciones incluidas y certificado de participación. Para Hacer Algo con tu tiempo.",
    type: "website",
    url: "https://phaedutech.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="bg-[#0A0A0A] text-white antialiased min-h-full">
        {children}
      </body>
    </html>
  );
}
