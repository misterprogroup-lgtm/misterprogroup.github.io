import type { Metadata } from "next";

import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Confidentialite",
  description: "Consultez la politique de confidentialite de NgowaMix concernant les comptes, les ecoutes, les paiements et les donnees utilisateur.",
  path: "/confidentialite"
});

export default function ConfidentialitePage() {
  return (
    <>
      <PageIntro
        eyebrow="Confidentialite"
        title="Politique de confidentialite"
        description="NgowaMix est concu pour limiter les frictions et preparer une gestion propre des donnees utilisateur, de l'historique d'ecoute aux paiements futurs."
      />

      <section className="panel rounded-[1.8rem] p-6 text-sm leading-7 text-stone-300">
        <ul className="space-y-4">
          <li>Les donnees utilisateur affichees ici sont mockees pour la demonstration.</li>
          <li>Une vraie mise en production devra ajouter consentement, chiffrement et retention encadree.</li>
          <li>Les paiements futurs devront etre traites via un prestataire conforme et securise.</li>
          <li>Les historiques d'ecoute et telechargements servent a personnaliser l'experience utilisateur.</li>
        </ul>
      </section>
    </>
  );
}
