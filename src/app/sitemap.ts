import type { MetadataRoute } from "next";
import { contact } from "@/data/contact";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = contact.siteUrl;

  return [
    {
      url: base,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/o-nas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/przestrzenie`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/przestrzenie/sala-glowna`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/przestrzenie/sale-konferencyjne`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/przestrzenie/foyer`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/przestrzenie/kawiarnia`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/realizacje`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/wynajem`,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${base}/kontakt`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/polityka-prywatnosci`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
