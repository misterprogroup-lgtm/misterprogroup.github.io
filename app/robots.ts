import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/profil", "/connexion", "/inscription", "/api"]
      }
    ],
    sitemap: `${siteUrl.origin}/sitemap.xml`,
    host: siteUrl.origin
  };
}
