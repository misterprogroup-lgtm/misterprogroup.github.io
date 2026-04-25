"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { buttonStyles } from "@/components/shared/button-styles";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [responseMessage, setResponseMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const payload =
        mode === "login"
          ? {
              email: String(formData.get("email") || ""),
              password: String(formData.get("password") || "")
            }
          : {
              firstName: String(formData.get("firstName") || ""),
              lastName: String(formData.get("lastName") || ""),
              email: String(formData.get("email") || ""),
              password: String(formData.get("password") || "")
            };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = (await response.json()) as { message?: string; redirectTo?: string; user?: { tier?: string } };

      if (!response.ok) {
        setResponseMessage(result.message || "Une erreur est survenue.");
        return;
      }

      setResponseMessage(result.message || `Compte ${result.user?.tier || "cree"} avec succes.`);

      if (result.redirectTo) {
        router.push(result.redirectTo);
        router.refresh();
      }
    });
  }

  return (
    <div className="panel rounded-[2rem] p-6 sm:p-8">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit(new FormData(event.currentTarget));
        }}
        className="grid gap-4"
      >
        {mode === "register" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-stone-200">
              <span>Prenom</span>
              <input
                name="firstName"
                required
                className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
              />
            </label>
            <label className="grid gap-2 text-sm text-stone-200">
              <span>Nom</span>
              <input
                name="lastName"
                required
                className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
              />
            </label>
          </div>
        ) : null}

        <label className="grid gap-2 text-sm text-stone-200">
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="vous@ngowamix.ci"
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-orange-300/50"
          />
        </label>

        <label className="grid gap-2 text-sm text-stone-200">
          <span>Mot de passe</span>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
          />
        </label>

        <button type="submit" disabled={isPending} className={buttonStyles({ variant: "primary", size: "lg" })}>
          {isPending ? "Chargement..." : mode === "login" ? "Se connecter" : "Creer mon compte"}
        </button>
      </form>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-stone-300">
        <p>Les sessions sont securisees et les comptes sont maintenant lies a la base de donnees.</p>
        {responseMessage ? <p className="mt-3 text-amber-100">{responseMessage}</p> : null}
      </div>
    </div>
  );
}
