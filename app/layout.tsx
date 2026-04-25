import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/lib/config/site";
import { getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "NgowaMix",
    template: "%s | NgowaMix"
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  manifest: "/manifest.webmanifest",
  keywords: [
    "musique ivoirienne",
    "tradi-moderne",
    "zouglou",
    "coupe-decale",
    "streaming musique",
    "telechargement premium",
    "Cote d'Ivoire",
    "NgowaMix"
  ],
  authors: [{ name: "NgowaMix" }],
  creator: "NgowaMix",
  publisher: "NgowaMix",
  alternates: {
    canonical: "/"
  },
  category: "music",
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: new URL("/opengraph-image", siteUrl),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.slogan}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [new URL("/opengraph-image", siteUrl).toString()]
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
    shortcut: ["/icon"]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.name
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060606",
  colorScheme: "dark"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="relative min-h-screen">
          <SiteHeader />
          <main className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
