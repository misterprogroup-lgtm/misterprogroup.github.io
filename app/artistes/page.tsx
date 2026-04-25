import type { Metadata } from "next";

import { CoverArt } from "@/components/shared/cover-art";
import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";
import { getArtists } from "@/lib/services/catalog-service";
import { formatCompactNumber } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Artistes",
  description: "Retrouvez les artistes ivoiriens mis en avant sur NgowaMix et decouvrez leurs univers, leurs styles et leurs audiences.",
  path: "/artistes"
});

export default async function ArtistesPage() {
  const artists = await getArtists();

  return (
    <>
      <PageIntro
        eyebrow="Artistes"
        title="Les visages et les voix qui portent la musique ivoirienne"
        description="Un espace pour decouvrir les talents populaires, comprendre leurs signatures artistiques et rapprocher le public des createurs locaux."
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {artists.map((artist) => (
          <article key={artist.id} className="panel rounded-[1.8rem] p-4">
            <CoverArt title={artist.name} subtitle={artist.location} mood={artist.coverMood} className="min-h-[250px]" />
            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">{artist.style}</p>
              <p className="mt-3 text-sm leading-7 text-stone-300">{artist.tagline}</p>
              <div className="mt-4 flex items-center justify-between gap-3 text-sm text-stone-300">
                <span>{formatCompactNumber(artist.monthlyListeners)} auditeurs / mois</span>
                <span>{artist.location}</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
