import type { Metadata } from "next";

import { AdminOverviewPanel } from "@/components/dashboard/admin-overview-panel";
import { PageIntro } from "@/components/shared/page-intro";
import { requireAdminUser } from "@/lib/auth/server";
import { createPageMetadata } from "@/lib/seo";
import { getArtists } from "@/lib/services/catalog-service";
import { getAdminOverview } from "@/lib/services/admin-service";

export const metadata: Metadata = createPageMetadata({
  title: "Dashboard Admin",
  description: "Administrez le catalogue, les uploads et les abonnements Premium de NgowaMix depuis un tableau de bord dedie.",
  path: "/admin",
  noIndex: true
});

export default async function AdminPage() {
  await requireAdminUser();
  const [overview, artists] = await Promise.all([getAdminOverview(), getArtists()]);

  return (
    <>
      <PageIntro
        eyebrow="Dashboard admin"
        title="Pilotez le catalogue, les uploads et les abonnements Premium"
        description="Une base d'administration claire pour ajouter des musiques, publier des artistes, suivre les statistiques et preparer la moderation de la plateforme."
      />
      <AdminOverviewPanel overview={overview} artists={artists} />
    </>
  );
}
