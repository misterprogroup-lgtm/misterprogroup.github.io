import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { buttonStyles } from "@/components/shared/button-styles";
import { siteConfig } from "@/lib/config/site";
import { getOptionalSessionUser } from "@/lib/auth/server";

export async function SiteHeader() {
  const sessionUser = await getOptionalSessionUser();

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-black/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label="Retour a l'accueil NgowaMix">
            <BrandMark compact />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {sessionUser ? (
              <>
                <Link href={sessionUser.role === "admin" ? "/admin" : "/profil"} className={buttonStyles({ variant: "ghost", size: "sm" })}>
                  {sessionUser.role === "admin" ? "Admin" : "Profil"}
                </Link>
                <a href="/api/auth/logout" className={buttonStyles({ variant: "secondary", size: "sm" })}>
                  Deconnexion
                </a>
              </>
            ) : (
              <>
                <Link href="/connexion" className={buttonStyles({ variant: "ghost", size: "sm" })}>
                  Connexion
                </Link>
                <Link href="/premium" className={buttonStyles({ variant: "primary", size: "sm" })}>
                  Passer Premium
                </Link>
              </>
            )}
          </div>
        </div>

        <nav className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex min-w-max items-center gap-2 rounded-full border border-white/8 bg-white/5 p-1">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-stone-200 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
