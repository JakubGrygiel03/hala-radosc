import type { MetadataRoute } from "next";
import { contact } from "@/data/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = contact.siteUrl;

  return [
    {
      url: base,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/przestrzenie`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/realizacje`,
      changeFrequency: "monthly",
      priority: 0.8,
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
