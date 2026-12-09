import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Furniture Portfolio",
  description: "Browse Ahmed Wood Art's custom kitchen cabinets, wardrobes, beds, dressing tables, doors and bespoke woodwork projects in Karachi.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Custom Furniture Portfolio | Ahmed Wood Art",
    description: "Explore custom kitchens, wardrobes and bespoke furniture projects crafted in Karachi.",
    url: "/portfolio",
  },
};

export default function PortfolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
