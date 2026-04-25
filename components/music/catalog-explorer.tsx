"use client";

import { useDeferredValue, useState } from "react";

import { MusicCard } from "@/components/music/music-card";
import type { CatalogFilter, Track } from "@/lib/types";

const filters: Array<{ value: CatalogFilter; label: string }> = [
  { value: "all", label: "Tout" },
  { value: "popular", label: "Populaire" },
  { value: "recent", label: "Recent" },
  { value: "artists", label: "Artistes" },
  { value: "playlists", label: "Playlists" }
];

export function CatalogExplorer({
  tracks,
  isPremium = false
}: {
  tracks: Track[];
  isPremium?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const deferredQuery = useDeferredValue(query);

  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const visibleTracks = tracks.filter((track) => {
    const matchesQuery =
      !normalizedQuery ||
      [track.title, track.artist, track.genre, track.description].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      );

    if (!matchesQuery) {
      return false;
    }

    if (filter === "popular") {
      return track.isPopular;
    }

    if (filter === "recent") {
      return track.isNew;
    }

    if (filter === "playlists") {
      return track.playlistSlugs.length > 0;
    }

    return true;
  });

  const sortedTracks =
    filter === "artists"
      ? [...visibleTracks].sort((a, b) => a.artist.localeCompare(b.artist))
      : [...visibleTracks].sort((a, b) => b.plays - a.plays);

  return (
    <div className="space-y-6">
      <div className="panel rounded-[1.8rem] p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="block">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.28em] text-orange-200/70">
              Rechercher
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Titre, artiste, genre..."
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-orange-300/50"
            />
          </label>

          <div>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.28em] text-orange-200/70">
              Filtres
            </span>
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filter === item.value
                      ? "bg-gradient-to-r from-orange-500 to-amber-300 text-stone-950"
                      : "border border-white/10 bg-white/5 text-stone-200 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-sm text-stone-300">
        <p>{sortedTracks.length} morceau(x) disponible(s) en streaming gratuit</p>
        <p>Telechargement reserve aux Premium actifs</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {sortedTracks.map((track) => (
          <MusicCard key={track.id} track={track} isPremium={isPremium} />
        ))}
      </div>
    </div>
  );
}
