import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { siteConfig } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-black/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <BrandMark />
            <p className="mt-4 text-sm leading-7 text-stone-300">
              NgowaMix valorise la musique tradi-moderne ivoirienne avec une experience mobile-first,
              un streaming gratuit pour tous et un Premium pense pour soutenir les artistes locaux.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-100/75">Explorer</h3>
              <div className="mt-3 flex flex-col gap-3 text-sm text-stone-300">
                {siteConfig.navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-100/75">Legal</h3>
              <div className="mt-3 flex flex-col gap-3 text-sm text-stone-300">
                {siteConfig.legalItems.map((item) => (
                  <Link key={item.href} href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                ))}
                <Link href="/a-propos" className="transition hover:text-white">
                  A propos
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/8 pt-6 text-xs uppercase tracking-[0.24em] text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Streaming gratuit, telechargement Premium uniquement.</span>
          <span>NgowaMix 2026</span>
        </div>
      </div>
    </footer>
  );
}
