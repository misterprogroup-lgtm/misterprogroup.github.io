import { buttonStyles } from "@/components/shared/button-styles";
import { getAdminOverview } from "@/lib/services/admin-service";
import { getArtists } from "@/lib/services/catalog-service";
import { StatCard } from "@/components/dashboard/stat-card";
import { formatCompactNumber } from "@/lib/utils";

type AdminData = Awaited<ReturnType<typeof getAdminOverview>>;
type Artists = Awaited<ReturnType<typeof getArtists>>;

export function AdminOverviewPanel({
  overview,
  artists
}: {
  overview: AdminData;
  artists: Artists;
}) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Musiques" value={String(overview.trackCount)} />
        <StatCard label="Artistes" value={String(overview.artistCount)} />
        <StatCard label="Ecoutes" value={formatCompactNumber(overview.totalStreams)} accent />
        <StatCard label="Telechargements" value={formatCompactNumber(overview.totalDownloads)} />
        <StatCard label="Premium" value={formatCompactNumber(overview.premiumSubscribers)} accent />
        <StatCard label="Utilisateurs actifs" value={formatCompactNumber(overview.activeUsers)} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="panel rounded-[1.8rem] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Gestion musique</p>
              <h2 className="display-font mt-3 text-3xl font-semibold text-white">Ajouter et publier</h2>
            </div>
            <span className="rounded-full border border-amber-300/30 bg-amber-200/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-amber-100">
              Admin only
            </span>
          </div>

          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm text-stone-200">
              <span>Titre du morceau</span>
              <input className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-orange-300/50" placeholder="Ex. Abidjan au Tam-Tam" />
            </label>
            <label className="grid gap-2 text-sm text-stone-200">
              <span>Artiste</span>
              <select className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-orange-300/50">
                {artists.map((artist) => (
                  <option key={artist.id}>{artist.name}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-stone-200">
                <span>Upload audio</span>
                <input type="file" className="rounded-2xl border border-dashed border-white/15 bg-black/20 px-4 py-3 text-white" />
              </label>
              <label className="grid gap-2 text-sm text-stone-200">
                <span>Upload cover</span>
                <input type="file" className="rounded-2xl border border-dashed border-white/15 bg-black/20 px-4 py-3 text-white" />
              </label>
            </div>
            <button type="button" className={buttonStyles({ variant: "primary", size: "lg" })}>
              Publier la musique
            </button>
          </div>
        </div>

        <div className="grid gap-5">
          <div className="panel rounded-[1.8rem] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Top titres</p>
            <div className="mt-4 space-y-4">
              {overview.topTracks.map((track, index) => (
                <div key={track.id} className="flex items-center justify-between gap-4 rounded-[1.4rem] border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-stone-400">#{index + 1}</p>
                    <p className="display-font mt-2 text-xl font-semibold text-white">{track.title}</p>
                    <p className="mt-1 text-sm text-stone-300">{track.artist}</p>
                  </div>
                  <span className="text-sm text-stone-300">{formatCompactNumber(track.plays)} ecoutes</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-soft rounded-[1.8rem] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Abonnements et utilisateurs</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
              <li>Suivi des membres gratuits et Premium.</li>
              <li>Verification future des paiements Orange Money, MTN Money, Moov Money et carte.</li>
              <li>Base prete pour brancher statistiques, moderation et relation artiste.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
