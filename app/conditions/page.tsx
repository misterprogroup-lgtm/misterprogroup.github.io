import type { Metadata } from "next";

import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Conditions",
  description: "Consultez les conditions d'utilisation de NgowaMix, notamment les regles de streaming gratuit et de telechargement reserve aux membres Premium.",
  path: "/conditions"
});

export default function ConditionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Conditions"
        title="Conditions d'utilisation de NgowaMix"
        description="Un cadre clair pour l'ecoute gratuite, le telechargement Premium et l'utilisation responsable des contenus musicaux presents sur la plateforme."
      />

      <section className="panel rounded-[1.8rem] p-6 text-sm leading-7 text-stone-300">
        <ul className="space-y-4">
          <li>L'ecoute en streaming est ouverte a tous les visiteurs.</li>
          <li>Le telechargement de musique est strictement reserve aux abonnements Premium actifs.</li>
          <li>Les contenus restent proteges par les droits de leurs titulaires respectifs.</li>
          <li>Les integrations de paiement seront activees ulterieurement avec verification des transactions.</li>
        </ul>
      </section>
    </>
  );
}
