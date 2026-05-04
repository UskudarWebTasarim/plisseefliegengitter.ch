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
  keywords: "Plissee Fliegengitter, Insektenschutz, Fliegengitter, Sineklik, Fenster, Schweiz",
  alternates: {
    canonical: "https://plisseefliegengitter.ch",
  },
  openGraph: {
    title: "Fliegengitter Fenster | Plissee Fliegengitter Schweiz",
    description: "Premium Fliegengitter Fenster und Plissee Fliegengitter für die Schweiz.",
    url: "https://plisseefliegengitter.ch",
    siteName: "Plissee Fliegengitter",
    locale: "de_CH",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Fliegengitter Fenster Schweiz",
  "description": "Premium Fliegengitter Fenster und Plissee Fliegengitter für die Schweiz",
  "url": "https://plisseefliegengitter.ch",
  "telephone": "+905403363873",
  "email": "info@fenetresystems.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bahnhofstrasse 15",
    "addressLocality": "Zürich",
    "postalCode": "8001",
    "addressCountry": "CH"
  },
  "areaServed": ["CH", "DE", "NL", "BE", "FR", "AT"],
  "priceRange": "€€"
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
