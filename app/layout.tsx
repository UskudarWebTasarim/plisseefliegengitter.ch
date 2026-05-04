import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Plissee Fliegengitter - Insektenschutz für Ihr Zuhause",
  description: "Plissee Fliegengitter schützt Ihr Zuhause vor Insekten. Professionelle Montage und hochwertige Qualität für Ihre Fenster.",
  keywords: "Plissee Fliegengitter, Insektenschutz, Fliegengitter, Sineklik, Fenster, Schweiz, isviçre sineklik, isviçre plise sineklik, isviçre plise perde, Schweiz Fliegengitter, Zürich Insektenschutz, Genf Fliegengitter, Basel Sineklik, Bern Plissee Fliegengitter, Luzern Fliegengitter, Winterthur Sineklik, Schweiz Plise Perde",
  alternates: {
    canonical: "https://plisseefliegengitter.ch",
  },
  openGraph: {
    title: "Plissee Fliegengitter Schweiz - Insektenschutz für Ihr Zuhause",
    description: "Plissee Fliegengitter schützt Ihr Zuhause vor Insekten. Professionelle Montage und hochwertige Qualität für Ihre Fenster in der Schweiz.",
    url: "https://plisseefliegengitter.ch",
    siteName: "Plissee Fliegengitter Schweiz",
    locale: "de_CH",
    type: "website",
    images: [
      {
        url: "https://plisseefliegengitter.ch/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Plissee Fliegengitter Schweiz - Insektenschutz"
      }
    ]
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Plissee Fliegengitter Schweiz - İsviçre Sineklik",
  "description": "Plissee Fliegengitter und Insektenschutz für die Schweiz und ganz Europa. isviçre sineklik, isviçre plise sineklik, isviçre plise perde",
  "url": "https://plisseefliegengitter.ch",
  "telephone": "+905403363873",
  "email": "info@fenetresystems.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bahnhofstrasse 15",
    "addressLocality": "Zürich",
    "addressRegion": "ZH",
    "postalCode": "8001",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "47.3769",
    "longitude": "8.5417"
  },
  "areaServed": ["CH", "DE", "NL", "BE", "FR", "AT", "IT"],
  "priceRange": "€€",
  "openingHours": "Mo-Fr 09:00-18:00",
  "sameAs": [
    "https://www.facebook.com/FenetreSystems/",
    "https://www.instagram.com/fenetresystems/",
    "https://x.com/FenetreSystems"
  ],
  "keywords": "Plissee Fliegengitter, Insektenschutz, Fliegengitter, Sineklik, Schweiz, isviçre sineklik, isviçre plise sineklik, isviçre plise perde, Zürich Insektenschutz, Genf Fliegengitter, Basel Sineklik"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
