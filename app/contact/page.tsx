import type { Metadata } from "next";

import { PageIntro } from "@/components/shared/page-intro";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Contactez l'equipe NgowaMix pour le support Premium, les partenariats artistes, la presse ou les retours produit.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Parlez avec l'equipe NgowaMix"
        description="Pour un partenariat artiste, une question abonnement, un retour produit ou une demande presse, cet espace peut servir de point de contact initial."
      />

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="panel rounded-[1.8rem] p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70">Coordonnees</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
            <p>Email : contact@ngowamix.ci</p>
            <p>Support Premium : premium@ngowamix.ci</p>
            <p>Partenariats artistes : artistes@ngowamix.ci</p>
          </div>
        </div>

        <form className="panel-soft rounded-[1.8rem] p-6">
          <div className="grid gap-4">
            <input placeholder="Votre nom" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-orange-300/50" />
            <input placeholder="Votre email" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-orange-300/50" />
            <textarea
              rows={5}
              placeholder="Votre message"
              className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none focus:border-orange-300/50"
            />
            <button type="button" className="rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-5 py-3 font-semibold text-stone-950">
              Envoyer
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
