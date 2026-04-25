import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/shared/auth-form";
import { buttonStyles } from "@/components/shared/button-styles";
import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Connexion",
  description: "Connectez-vous a votre compte NgowaMix pour retrouver votre historique d'ecoute, vos telechargements et votre abonnement Premium.",
  path: "/connexion",
  noIndex: true
});

export default function ConnexionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Connexion"
        title="Retrouvez vos ecoutes, vos telechargements et votre statut"
        description="Connectez-vous pour gerer votre profil NgowaMix, consulter votre historique et verifier votre abonnement Premium."
      />

      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="panel-soft rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Pourquoi se connecter ?</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
            <li>Retrouver votre historique d'ecoute.</li>
            <li>Acceder a vos telechargements si vous etes Premium.</li>
            <li>Suivre votre abonnement et vos preferences musicales.</li>
          </ul>
          <div className="mt-6">
            <Link href="/inscription" className={buttonStyles({ variant: "secondary" })}>
              Creer un compte
            </Link>
          </div>
        </div>

        <AuthForm mode="login" />
      </section>
    </>
  );
}
