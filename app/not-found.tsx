import Link from "next/link";

import { buttonStyles } from "@/components/shared/button-styles";
import { PageIntro } from "@/components/shared/page-intro";

export default function NotFound() {
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Introuvable"
        title="Cette page NgowaMix n'existe pas"
        description="Le lien a peut-etre change. Revenez au catalogue ou a l'accueil pour continuer l'exploration."
      />
      <Link href="/" className={buttonStyles({ variant: "primary" })}>
        Retour a l'accueil
      </Link>
    </div>
  );
}
