import Link from "next/link";

import { DownloadGateButton } from "@/components/premium/download-gate-button";
import { StatCard } from "@/components/dashboard/stat-card";
import { buttonStyles } from "@/components/shared/button-styles";
import { getUserProfile } from "@/lib/services/user-service";
import { formatLongDate } from "@/lib/utils";

type ProfileData = Awaited<ReturnType<typeof getUserProfile>>;

export function ProfileOverview({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="panel gold-border rounded-[1.8rem] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-orange-200/70">Profil utilisateur</p>
          <h2 className="display-font mt-3 text-3xl font-semibold text-white">
            {profile.firstName} {profile.lastName}
          </h2>
          <p className="mt-2 text-sm text-stone-300">{profile.email}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-stone-200">
              Statut : {profile.tier === "premium" ? "Premium" : "Gratuit"}
            </span>
            {profile.currentPlan ? (
              <span className="rounded-full border border-amber-300/25 bg-amber-200/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-amber-100">
                Plan : {profile.currentPlan.name}
              </span>
            ) : null}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <StatCard label="Ecoutes recentes" value={String(profile.listeningHistory.length)} />
            <StatCard label="Telechargements" value={String(profile.downloads.length)} accent />
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Gestion abonnement</p>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              Retrouvez ici votre historique d'ecoute, vos telechargements et le suivi de votre abonnement Premium.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link href="/premium" className={buttonStyles({ variant: "primary", size: "sm" })}>
                Gerer mon abonnement
              </Link>
              <Link href="/connexion" className={buttonStyles({ variant: "secondary", size: "sm" })}>
                Changer de compte
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-5">
          <div className="panel rounded-[1.8rem] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Historique d'ecoute</p>
            <div className="mt-4 space-y-4">
              {profile.listeningHistory.map((item) =>
                item.track ? (
                  <div key={`${item.trackSlug}-${item.listenedAt}`} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="display-font text-xl font-semibold text-white">{item.track.title}</p>
                        <p className="mt-1 text-sm text-stone-300">{item.track.artist}</p>
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-stone-200">
                        {item.progressPercent}% ecoute
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-stone-400">{formatLongDate(item.listenedAt)}</p>
                  </div>
                ) : null
              )}
            </div>
          </div>

          <div className="panel rounded-[1.8rem] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Mes telechargements</p>
            <div className="mt-4 space-y-4">
              {profile.downloads.map((item) =>
                item.track ? (
                  <div key={`${item.trackSlug}-${item.downloadedAt}`} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="display-font text-xl font-semibold text-white">{item.track.title}</p>
                        <p className="mt-1 text-sm text-stone-300">{item.track.artist}</p>
                      </div>
                      <DownloadGateButton
                        isPremium={profile.tier === "premium"}
                        trackTitle={item.track.title}
                        downloadUrl={`/api/catalog/${item.track.slug}/download?tier=premium`}
                      />
                    </div>
                    <p className="mt-3 text-sm text-stone-400">Telecharge le {formatLongDate(item.downloadedAt)}</p>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="panel-soft rounded-[1.8rem] p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Genres favoris</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {profile.favoriteGenres.map((genre) => (
            <span key={genre} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-200">
              {genre}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
