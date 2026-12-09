import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Furniture Design & Installation Process",
  description: "See how Ahmed Wood Art takes custom furniture projects from consultation and 3D design to fabrication, delivery and installation across Karachi.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "Our Process | Ahmed Wood Art",
    description: "From consultation to installation, discover how we create bespoke woodwork in Karachi.",
    url: "/process",
  },
};

export default function ProcessLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
