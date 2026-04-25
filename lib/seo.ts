import type { Metadata } from "next";

import { siteConfig } from "@/lib/config/site";
import { env } from "@/lib/env";

export function getSiteUrl() {
  try {
    return new URL(env.siteUrl);
  } catch {
    return new URL("http://localhost:3000");
  }
}

function toAbsoluteUrl(path: string) {
  return new URL(path, getSiteUrl()).toString();
}

export function createPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = toAbsoluteUrl(input.path);
  const socialTitle = `${input.title} | ${siteConfig.name}`;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      type: "website",
      locale: "fr_CI",
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: socialTitle,
      description: input.description,
      images: [
        {
          url: toAbsoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - ${input.title}`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: input.description,
      images: [toAbsoluteUrl("/opengraph-image")]
    },
    robots: input.noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true
          }
        }
      : undefined
  };
}
