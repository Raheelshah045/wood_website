import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-hero-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmed-woodart.vercel.app"),
  title: {
    default: "Ahmed Wood Art | Custom Furniture & Woodwork in Karachi",
    template: "%s | Ahmed Wood Art",
  },
  description:
    "Explore custom kitchens, wardrobes, dressing tables and bespoke woodwork by Ahmed Wood Art in Karachi. Book a design consultation for your home or office.",
  applicationName: "Ahmed Wood Art",
  authors: [{ name: "Ahmed Wood Art" }],
  creator: "Ahmed Wood Art",
  publisher: "Ahmed Wood Art",
  alternates: { canonical: "/" },
  keywords: [
    "custom furniture Karachi",
    "woodwork Karachi",
    "custom kitchen cabinets Karachi",
    "wardrobes Karachi",
    "bespoke furniture",
    "dressing tables",
    "interior woodwork",
    "Ahmed Wood Art",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://ahmed-woodart.vercel.app",
    siteName: "Ahmed Wood Art",
    title: "Ahmed Wood Art | Custom Furniture & Woodwork in Karachi",
    description:
      "Handcrafted kitchens, wardrobes and bespoke interiors, designed and built in Karachi.",
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 512,
        alt: "Ahmed Wood Art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Wood Art | Custom Furniture & Woodwork in Karachi",
    description:
      "Handcrafted kitchens, wardrobes and bespoke interiors in Karachi.",
    images: ["/logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorantGaramond.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FurnitureStore","@id":"https://ahmed-woodart.vercel.app/#business","name":"Ahmed Wood Art","url":"https://ahmed-woodart.vercel.app","image":"https://ahmed-woodart.vercel.app/logo.webp","description":"Custom kitchens, wardrobes, dressing tables and bespoke woodwork in Karachi, Pakistan.","telephone":"+923172568882","email":"ahmedwoodart66@gmail.com","address":{"@type":"PostalAddress","addressLocality":"Karachi","addressRegion":"Sindh","addressCountry":"PK"},"areaServed":{"@type":"City","name":"Karachi"},"sameAs":["https://instagram.com/ahmed_woodart"],"contactPoint":[{"@type":"ContactPoint","telephone":"+923172568882","contactType":"customer service","availableLanguage":["English","Urdu"]}],"hasOfferCatalog":{"@type":"OfferCatalog","name":"Custom Furniture & Woodwork","itemListElement":[{"@type":"OfferCatalog","name":"Custom Kitchen Cabinets"},{"@type":"OfferCatalog","name":"Wardrobes"},{"@type":"OfferCatalog","name":"Dressing Tables"},{"@type":"OfferCatalog","name":"Bespoke Furniture"}]}}) }}
        />
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
