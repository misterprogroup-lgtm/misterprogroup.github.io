import type { Metadata } from "next";

import { CheckoutCard } from "@/components/premium/checkout-card";
import { PageIntro } from "@/components/shared/page-intro";
import { getOptionalSessionUser } from "@/lib/auth/server";
import { createPageMetadata } from "@/lib/seo";
import { getPaymentMethods, getPremiumPlans } from "@/lib/services/premium-service";

export const metadata: Metadata = createPageMetadata({
  title: "Premium",
  description: "Comparez les offres Premium NgowaMix a 8 000 FCFA par mois ou 60 000 FCFA par an pour telecharger vos musiques preferees.",
  path: "/premium"
});

export default async function PremiumPage() {
  const [plans, paymentMethods, sessionUser] = await Promise.all([
    getPremiumPlans(),
    getPaymentMethods(),
    getOptionalSessionUser()
  ]);

  return (
    <>
      <PageIntro
        eyebrow="Abonnement Premium"
        title="Deux offres simples pour telecharger legalement et soutenir les artistes"
        description="Le streaming reste gratuit pour tous. En Premium, vos telechargements sont illimites, votre experience est enrichie et la plateforme peut mieux remunerer la creation locale."
      />

      <section className="grid gap-5 xl:grid-cols-2">
        {plans.map((plan) => (
          <CheckoutCard key={plan.id} plan={plan} paymentMethods={paymentMethods} defaultEmail={sessionUser?.email || ""} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="panel rounded-[1.8rem] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Paiements prevus</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {paymentMethods.map((method) => (
              <div key={method.id} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                <p className="display-font text-xl font-semibold text-white">{method.label}</p>
                <p className="mt-2 text-sm leading-7 text-stone-300">{method.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-soft rounded-[1.8rem] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Architecture evolutive</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
            <li>Verification du statut Premium avant chaque telechargement.</li>
            <li>Points d'integration prepares pour mobile money et carte bancaire.</li>
            <li>Compatibilite cloud pour stockage audio type AWS S3 ou equivalent.</li>
            <li>Base facile a etendre vers application mobile et notifications.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
