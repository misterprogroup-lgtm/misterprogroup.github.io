"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonStyles } from "@/components/shared/button-styles";
import { cn } from "@/lib/utils";

export function DownloadGateButton({
  isPremium = false,
  downloadUrl,
  trackTitle
}: {
  isPremium?: boolean;
  downloadUrl?: string;
  trackTitle: string;
}) {
  const [open, setOpen] = useState(false);

  if (isPremium && downloadUrl) {
    return (
      <a href={downloadUrl} download className={buttonStyles({ variant: "primary", size: "sm" })}>
        Telecharger
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(buttonStyles({ variant: "dark", size: "sm" }), "w-full sm:w-auto")}
      >
        Telecharger
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 px-4 backdrop-blur-md">
          <div className="panel gold-border w-full max-w-md rounded-[2rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-orange-200/70">Premium requis</p>
            <h3 className="display-font mt-3 text-2xl font-semibold text-white">Telechargement verrouille</h3>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              Passez Premium sur NgowaMix pour telecharger vos musiques preferees.
              {trackTitle ? ` "${trackTitle}"` : ""}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/premium" className={buttonStyles({ variant: "primary" })}>
                S'abonner maintenant
              </Link>
              <button type="button" onClick={() => setOpen(false)} className={buttonStyles({ variant: "secondary" })}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
