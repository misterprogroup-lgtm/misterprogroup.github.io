import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/shared/auth-form";
import { buttonStyles } from "@/components/shared/button-styles";
import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Inscription",
  description: "Creez votre compte NgowaMix pour ecouter gratuitement et passer ensuite au statut Premium si vous souhaitez telecharger.",
  path: "/inscription",
  noIndex: true
});

export default function InscriptionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Inscription"
        title="Creez votre compte NgowaMix en quelques secondes"
        description="Un compte gratuit suffit pour ecouter partout. Passez ensuite Premium si vous voulez telecharger et debloquer l'experience complete."
      />

      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="panel-soft rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Avec votre compte</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
            <li>Streaming gratuit immediat.</li>
            <li>Profil utilisateur et historique d'ecoute.</li>
            <li>Passage simple au statut Premium.</li>
          </ul>
          <div className="mt-6">
            <Link href="/connexion" className={buttonStyles({ variant: "secondary" })}>
              J'ai deja un compte
            </Link>
          </div>
        </div>

        <AuthForm mode="register" />
      </section>
    </>
  );
}
