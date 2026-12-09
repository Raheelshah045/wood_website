import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Craftsmanship",
  description: "Meet Ahmed Wood Art, a Karachi-based custom furniture and woodwork team creating kitchens, wardrobes and bespoke interiors with quality materials and precise craftsmanship.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Ahmed Wood Art | Custom Woodwork in Karachi",
    description: "Learn about our craftsmanship, materials and approach to custom furniture in Karachi.",
    url: "/about",
  },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
