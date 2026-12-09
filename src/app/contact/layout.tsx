import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Free Design Consultation",
  description: "Contact Ahmed Wood Art in Karachi to discuss custom kitchens, wardrobes, dressing tables and bespoke furniture. Call or WhatsApp to arrange a consultation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Ahmed Wood Art | Karachi",
    description: "Discuss your custom furniture project and arrange a design consultation in Karachi.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
