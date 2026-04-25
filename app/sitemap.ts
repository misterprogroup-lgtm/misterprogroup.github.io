import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/seo";

const publicRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/musiques", priority: 0.95, changeFrequency: "daily" as const },
  { path: "/artistes", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/playlists", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/premium", priority: 0.92, changeFrequency: "weekly" as const },
  { path: "/a-propos", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/conditions", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/confidentialite", priority: 0.5, changeFrequency: "yearly" as const }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: new URL(route.path, siteUrl).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
