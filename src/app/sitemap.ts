import type { MetadataRoute } from "next";

const siteUrl = "https://ahmed-woodart.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/portfolio` },
    { url: `${siteUrl}/process` },
    { url: `${siteUrl}/contact` },
  ];
}
