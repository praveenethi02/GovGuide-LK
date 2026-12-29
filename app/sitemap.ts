import type { MetadataRoute } from "next";
import { serviceGuides } from "../lib/service-guides";
import { getSiteUrl } from "../lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  return [
    { url: new URL("/", base).toString(), lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...serviceGuides.map(({ slug }) => ({
      url: new URL(`/services/${slug}`, base).toString(),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
