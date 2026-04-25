import type { Metadata } from "next";

import { FeaturedArtists } from "@/components/sections/featured-artists";
import { HomeHero } from "@/components/sections/home-hero";
import { NewSounds } from "@/components/sections/new-sounds";
import { PremiumCta } from "@/components/sections/premium-cta";
import { StreamingNote } from "@/components/sections/streaming-note";
import { createPageMetadata } from "@/lib/seo";
import { getArtists, getCatalog } from "@/lib/services/catalog-service";
import { getPremiumPlans } from "@/lib/services/premium-service";

export const metadata: Metadata = createPageMetadata({
  title: "Accueil",
  description: "Ecoutez gratuitement la musique tradi-moderne ivoirienne, decouvrez les nouveaux sons et passez Premium pour telecharger vos morceaux preferes.",
  path: "/"
});

export default async function HomePage() {
  const [artists, catalog, plans] = await Promise.all([getArtists(), getCatalog({ filter: "all" }), getPremiumPlans()]);

  return (
    <>
      <HomeHero />
      <StreamingNote />
      <FeaturedArtists artists={artists} />
      <NewSounds tracks={catalog.tracks.filter((track) => track.isNew)} />
      <PremiumCta plans={plans} />
    </>
  );
}
