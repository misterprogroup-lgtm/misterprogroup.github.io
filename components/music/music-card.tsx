import { AudioPlayer } from "@/components/music/audio-player";
import { DownloadGateButton } from "@/components/premium/download-gate-button";
import { CoverArt } from "@/components/shared/cover-art";
import type { Track } from "@/lib/types";
import { formatCompactNumber, formatLongDate } from "@/lib/utils";

export function MusicCard({
  track,
  isPremium = false
}: {
  track: Track;
  isPremium?: boolean;
}) {
  return (
    <article className="panel rounded-[1.8rem] p-4">
      <CoverArt title={track.title} subtitle={track.artist} mood={track.coverMood} className="min-h-[240px]" />

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="display-font text-2xl font-semibold text-white">{track.title}</p>
            <p className="mt-1 text-sm text-stone-300">{track.artist}</p>
          </div>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-100">
            {track.genre}
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-stone-300">{track.description}</p>

        <div className="mt-4 grid gap-2 text-xs uppercase tracking-[0.24em] text-stone-400 sm:grid-cols-3">
          <span>{track.duration}</span>
          <span>{formatCompactNumber(track.plays)} ecoutes</span>
          <span>{formatLongDate(track.releaseDate)}</span>
        </div>

        <div className="mt-4">
          <AudioPlayer src={track.streamUrl} title={`${track.title} - ${track.artist}`} />
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-stone-300">
            L'ecoute est gratuite sur NgowaMix. Le telechargement est reserve aux membres Premium.
          </p>
          <DownloadGateButton
            isPremium={isPremium}
            trackTitle={track.title}
            downloadUrl={`/api/catalog/${track.slug}/download`}
          />
        </div>
      </div>
    </article>
  );
}
