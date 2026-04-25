import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { buttonStyles } from "@/components/shared/button-styles";
import { siteConfig } from "@/lib/config/site";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] panel kente-glow px-6 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <div className="hero-orb animate-float h-32 w-32 bg-orange-500/28 sm:h-48 sm:w-48" style={{ top: "-24px", right: "-24px" }} />
      <div className="hero-orb h-24 w-24 bg-amber-200/20" style={{ bottom: "24px", left: "12px" }} />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="animate-rise">
          <BrandMark className="mb-8" />
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-orange-200/70">
            Plateforme ivoirienne de streaming
          </p>
          <h1 className="display-font max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Ecoutez la musique tradi-moderne ivoirienne partout, a tout moment
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
            {siteConfig.slogan}. Un univers premium, culturel et mobile-first pour faire rayonner
            les artistes ivoiriens, avec streaming gratuit pour tous et telechargement reserve aux
            membres Premium.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/musiques" className={buttonStyles({ variant: "primary", size: "lg" })}>
              Ecouter gratuitement
            </Link>
            <Link href="/premium" className={buttonStyles({ variant: "secondary", size: "lg" })}>
              Passer Premium
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Streaming gratuit", value: "100%" },
              { label: "Offre Premium", value: "8 000 FCFA" },
              { label: "Artistes mis en avant", value: "Locaux" }
            ].map((item) => (
              <div key={item.label} className="panel-soft rounded-2xl px-4 py-4">
                <p className="text-xs uppercase tracking-[0.28em] text-stone-400">{item.label}</p>
                <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 animate-rise">
          <div className="panel-soft surface-pattern rounded-[1.8rem] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Free streaming</p>
                <h2 className="mt-2 display-font text-2xl font-semibold text-white">Ecoute libre, partout</h2>
              </div>
              <span className="rounded-full border border-amber-300/25 bg-amber-200/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-100">
                Mobile first
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              L'ecoute est gratuite sur NgowaMix. Le telechargement est reserve aux membres Premium.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.6rem] bg-gradient-to-br from-orange-500 to-amber-300 p-[1px]">
              <div className="h-full rounded-[1.55rem] bg-black/85 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Mensuel</p>
                <p className="mt-3 display-font text-3xl font-semibold text-white">8 000 FCFA</p>
                <p className="mt-2 text-sm text-stone-300">Telechargements illimites et contenus exclusifs.</p>
              </div>
            </div>

            <div className="panel-soft rounded-[1.6rem] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Annuel</p>
              <p className="mt-3 display-font text-3xl font-semibold text-white">60 000 FCFA</p>
              <p className="mt-2 text-sm text-stone-300">La meilleure offre pour les auditeurs fideles.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
