import Link from "next/link";

import { CoverArt } from "@/components/shared/cover-art";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Artist } from "@/lib/types";
import { formatCompactNumber } from "@/lib/utils";

export function FeaturedArtists({ artists }: { artists: Artist[] }) {
  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Talents ivoiriens"
          title="Les artistes qui font vibrer NgowaMix"
          description="Une selection pensee pour mettre en avant les artistes populaires, les signatures culturelles fortes et les univers qui portent la tradition vers l'avenir."
        />
        <Link
          href="/artistes"
          className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-200/70 transition hover:text-white"
        >
          Voir tous les artistes
        </Link>
      </div>

      <div className="grid-auto-fit gap-5">
        {artists.slice(0, 4).map((artist) => (
          <article key={artist.id} className="panel rounded-[1.8rem] p-4">
            <CoverArt title={artist.name} subtitle={artist.location} mood={artist.coverMood} className="min-h-[240px]" />
            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">{artist.style}</p>
              <p className="mt-3 text-sm leading-7 text-stone-300">{artist.tagline}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-stone-300">
                <span>{formatCompactNumber(artist.monthlyListeners)} auditeurs / mois</span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/80">
                  {artist.location}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
