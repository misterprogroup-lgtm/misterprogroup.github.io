import Link from "next/link";

import { buttonStyles } from "@/components/shared/button-styles";
import { SectionHeading } from "@/components/shared/section-heading";
import type { PremiumPlan } from "@/lib/types";
import { formatCurrencyFcfa } from "@/lib/utils";

export function PremiumCta({ plans }: { plans: PremiumPlan[] }) {
  return (
    <section className="panel gold-border rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Premium"
          title="Telechargez uniquement si votre abonnement est actif"
          description="Le modele est simple : tout le monde peut ecouter gratuitement. Les telechargements, le contenu exclusif et le soutien direct aux artistes sont reserves aux membres Premium."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[1.6rem] border p-5 ${plan.highlighted ? "border-amber-300/35 bg-amber-200/8" : "border-white/10 bg-white/5"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">{plan.name}</p>
                  <p className="mt-3 display-font text-3xl font-semibold text-white">
                    {formatCurrencyFcfa(plan.priceFcfa)}
                    <span className="ml-2 text-base text-stone-300">{plan.cycleLabel}</span>
                  </p>
                </div>
                {plan.badge ? (
                  <span className="rounded-full border border-amber-300/30 bg-amber-200/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-100">
                    {plan.badge}
                  </span>
                ) : null}
              </div>
              <ul className="mt-4 space-y-3 text-sm text-stone-300">
                {plan.features.slice(0, 3).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/premium" className={buttonStyles({ variant: "primary" })}>
          S'abonner maintenant
        </Link>
        <Link href="/profil" className={buttonStyles({ variant: "secondary" })}>
          Voir mon profil
        </Link>
      </div>
    </section>
  );
}
