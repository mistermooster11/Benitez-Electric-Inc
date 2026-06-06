import type { Metadata } from "next";
import "./globals.css";
import "@/styles/common.css";
import Header from "@/components/custom/header/Header";
import Footer from "@/components/custom/footer/Footer";
import PageTransition from "@/components/custom/page-transition/PageTransition";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import SalePopup from '@/components/custom/popup/SalePopup'

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "Benitez Electric Inc — Licensed Electrician | Lake Worth Beach, FL",
    template: "%s | Benitez Electric Inc",
  },
  description:
    "Licensed Master Electrician serving Palm Beach County. Panel upgrades, EV chargers, residential rewiring, generators & 24/7 emergency service. License EC13013904.",
  alternates: {
    canonical: "https://[TODO: production-domain]",
  },
  openGraph: {
    type: "website",
    siteName: "Benitez Electric Inc",
    title: "Benitez Electric Inc — Licensed Electrician | Lake Worth Beach, FL",
    description:
      "Licensed Master Electrician serving Palm Beach County. Panel upgrades, EV chargers, residential rewiring, generators & 24/7 emergency service.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Benitez Electric Inc" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "Benitez Electric Inc",
  "telephone": "+17867214030",
  "url": "https://[TODO: production-domain]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "620 S N St",
    "addressLocality": "Lake Worth Beach",
    "addressRegion": "FL",
    "postalCode": "33460",
    "addressCountry": "US"
  },
  "areaServed": [
    { "@type": "City", "name": "Lake Worth Beach" },
    { "@type": "City", "name": "West Palm Beach" },
    { "@type": "City", "name": "Boynton Beach" },
    { "@type": "City", "name": "Delray Beach" },
    { "@type": "City", "name": "Boca Raton" },
    { "@type": "City", "name": "Palm Beach" }
  ],
  "openingHours": "Mo-Su 00:00-24:00",
  "priceRange": "$$",
  "hasCredential": "Florida Electrical Contractor License EC13013904",
  "foundingDate": "2022-07-29"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <PageTransition />
        <SalePopup businessName="Benitez Electric Inc" expiryDate="June 20, 2026" trade="electricians" />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
