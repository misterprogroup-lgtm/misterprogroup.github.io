import type { Metadata } from "next";

import { CatalogExplorer } from "@/components/music/catalog-explorer";
import { PageIntro } from "@/components/shared/page-intro";
import { getOptionalSessionUser } from "@/lib/auth/server";
import { createPageMetadata } from "@/lib/seo";
import { getCatalog } from "@/lib/services/catalog-service";

export const metadata: Metadata = createPageMetadata({
  title: "Musiques",
  description: "Parcourez le catalogue NgowaMix, recherchez par artiste ou genre et lancez l'ecoute en streaming gratuit sur mobile comme sur desktop.",
  path: "/musiques"
});

export default async function MusiquesPage() {
  const [{ tracks }, sessionUser] = await Promise.all([getCatalog(), getOptionalSessionUser()]);

  return (
    <>
      <PageIntro
        eyebrow="Catalogue musical"
        title="Tous les sons tradi-modernes, zouglou et coupé-décalé au meme endroit"
        description="Recherchez rapidement, filtrez par popularite, nouveaute, artistes ou playlists et lancez l'ecoute tout de suite grace au lecteur integre."
      />
      <CatalogExplorer tracks={tracks} isPremium={sessionUser?.tier === "premium"} />
    </>
  );
}
