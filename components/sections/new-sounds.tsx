import Link from "next/link";

import { AudioPlayer } from "@/components/music/audio-player";
import { CoverArt } from "@/components/shared/cover-art";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Track } from "@/lib/types";

export function NewSounds({ tracks }: { tracks: Track[] }) {
  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Nouveaux sons"
          title="Des sorties fraiches, pensees pour l'ecoute mobile"
          description="Des singles frais, des refrains memorables et un player integre pour ecouter instantanement sans compte obligatoire."
        />
        <Link
          href="/musiques"
          className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-200/70 transition hover:text-white"
        >
          Explorer le catalogue
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {tracks.slice(0, 3).map((track) => (
          <article key={track.id} className="panel rounded-[1.8rem] p-4">
            <CoverArt title={track.title} subtitle={track.artist} mood={track.coverMood} className="min-h-[220px]" />
            <div className="mt-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="display-font text-xl font-semibold text-white">{track.title}</p>
                  <p className="mt-1 text-sm text-stone-300">{track.artist}</p>
                </div>
                <span className="rounded-full border border-orange-300/20 bg-orange-300/8 px-3 py-1 text-xs uppercase tracking-[0.24em] text-orange-100">
                  {track.genre}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-stone-300">{track.description}</p>
              <div className="mt-4">
                <AudioPlayer src={track.streamUrl} title={track.title} compact />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
