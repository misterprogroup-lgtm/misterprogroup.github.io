import type { Metadata } from "next";

import { ProfileOverview } from "@/components/dashboard/profile-overview";
import { PageIntro } from "@/components/shared/page-intro";
import { requireSessionUser } from "@/lib/auth/server";
import { createPageMetadata } from "@/lib/seo";
import { getUserProfile } from "@/lib/services/user-service";

export const metadata: Metadata = createPageMetadata({
  title: "Profil",
  description: "Consultez votre espace personnel NgowaMix avec votre historique d'ecoute, vos telechargements et votre statut Gratuit ou Premium.",
  path: "/profil",
  noIndex: true
});

export default async function ProfilPage() {
  const sessionUser = await requireSessionUser();
  const profile = await getUserProfile(sessionUser.id);

  return (
    <>
      <PageIntro
        eyebrow="Espace utilisateur"
        title="Votre ecoute, votre abonnement et vos telechargements au meme endroit"
        description="Un espace simple pour suivre votre activite, gerer votre statut Gratuit ou Premium et revenir vite sur vos morceaux favoris."
      />
      <ProfileOverview profile={profile} />
    </>
  );
}
