import type { Metadata } from "next";

import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "A propos",
  description: "Decouvrez la vision de NgowaMix pour la musique tradi-moderne ivoirienne, le streaming gratuit et le soutien durable aux artistes locaux.",
  path: "/a-propos"
});

export default function AProposPage() {
  return (
    <>
      <PageIntro
        eyebrow="A propos"
        title="NgowaMix met le patrimoine musical ivoirien au coeur d'une experience moderne"
        description="La plateforme est pensee pour rapprocher les auditeurs de la culture locale, offrir une experience rapide sur mobile et soutenir les artistes par un modele Premium clair."
      />

      <section className="panel rounded-[1.8rem] p-6 text-sm leading-7 text-stone-300">
        <p>
          NgowaMix est une vitrine pour la musique tradi-moderne ivoirienne, avec une identite visuelle premium,
          un streaming gratuit ouvert a tous et des avantages reserves aux membres Premium. La promesse est simple :
          rendre l'acces a la culture plus direct tout en preparant une vraie monetisation locale respectueuse des artistes.
        </p>
      </section>
    </>
  );
}
