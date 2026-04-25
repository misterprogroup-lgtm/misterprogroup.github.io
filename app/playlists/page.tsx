import type { Metadata } from "next";

import { CoverArt } from "@/components/shared/cover-art";
import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";
import { getCatalog, getPlaylists } from "@/lib/services/catalog-service";

export const metadata: Metadata = createPageMetadata({
  title: "Playlists",
  description: "Explorez des playlists NgowaMix pensees pour les ambiances ivoiriennes: fete, maquis, route, heritage et nuits premium.",
  path: "/playlists"
});

export default async function PlaylistsPage() {
  const [playlists, catalog] = await Promise.all([getPlaylists(), getCatalog()]);

  return (
    <>
      <PageIntro
        eyebrow="Playlists"
        title="Des selections qui racontent une ambiance ivoirienne"
        description="Des playlists rapides a comprendre, faciles a lancer sur mobile et construites pour differents moments : fete, heritage, nuit, route ou maquis."
      />

      <section className="grid gap-5 lg:grid-cols-2">
        {playlists.map((playlist) => {
          const playlistTracks = catalog.tracks.filter((track) => playlist.trackSlugs.includes(track.slug));

          return (
            <article key={playlist.id} className="panel rounded-[1.8rem] p-4">
              <CoverArt title={playlist.title} subtitle={playlist.mood} mood={playlist.coverMood} className="min-h-[220px]" />
              <div className="mt-4">
                <p className="display-font text-2xl font-semibold text-white">{playlist.title}</p>
                <p className="mt-2 text-sm leading-7 text-stone-300">{playlist.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {playlistTracks.map((track) => (
                    <span key={track.id} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-stone-200">
                      {track.title}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
