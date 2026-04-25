"use client";

import { useState, useTransition } from "react";

import { buttonStyles } from "@/components/shared/button-styles";
import type { PaymentMethod, PremiumPlan } from "@/lib/types";
import { formatCurrencyFcfa } from "@/lib/utils";

export function CheckoutCard({
  plan,
  paymentMethods,
  defaultEmail = ""
}: {
  plan: PremiumPlan;
  paymentMethods: PaymentMethod[];
  defaultEmail?: string;
}) {
  const [paymentMethodId, setPaymentMethodId] = useState(paymentMethods[0]?.id || "");
  const [email, setEmail] = useState(defaultEmail);
  const [phoneNumber, setPhoneNumber] = useState("+2250707070707");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submitCheckout() {
    startTransition(async () => {
      const response = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          planId: plan.id,
          paymentMethodId,
          email,
          phoneNumber
        })
      });

      const result = (await response.json()) as { message?: string; redirectTo?: string; session?: { paymentUrl?: string; nextStep?: string } };

      if (!response.ok) {
        setFeedback(result.message || "Impossible d'initialiser le paiement.");
        return;
      }

      setFeedback(result.message || result.session?.nextStep || "Flux de paiement prepare.");

      if (result.redirectTo) {
        window.location.href = result.redirectTo;
      }
    });
  }

  return (
    <div className={`rounded-[1.8rem] border p-6 ${plan.highlighted ? "border-amber-300/35 bg-amber-200/10" : "border-white/10 bg-white/5"}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-200/70">{plan.name}</p>
          <h3 className="display-font mt-3 text-3xl font-semibold text-white">
            {formatCurrencyFcfa(plan.priceFcfa)}
            <span className="ml-2 text-base text-stone-300">{plan.cycleLabel}</span>
          </h3>
          {plan.equivalentMonthlyFcfa ? (
            <p className="mt-2 text-sm text-stone-300">Equivalent a {formatCurrencyFcfa(plan.equivalentMonthlyFcfa)} / mois</p>
          ) : null}
        </div>
        {plan.badge ? (
          <span className="rounded-full border border-amber-300/30 bg-black/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-100">
            {plan.badge}
          </span>
        ) : null}
      </div>

      <ul className="mt-5 space-y-3 text-sm text-stone-300">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <div className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm text-stone-200">
          <span>Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
          />
        </label>

        <label className="grid gap-2 text-sm text-stone-200">
          <span>Numero Mobile Money</span>
          <input
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            type="tel"
            placeholder="+2250707070707"
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
          />
        </label>

        <label className="grid gap-2 text-sm text-stone-200">
          <span>Methode de paiement</span>
          <select
            value={paymentMethodId}
            onChange={(event) => setPaymentMethodId(event.target.value)}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-orange-300/50"
          >
            {paymentMethods.map((method) => (
              <option key={method.id} value={method.id}>
                {method.label} {method.ready ? "" : "- configuration requise"}
              </option>
            ))}
          </select>
        </label>

        <button type="button" disabled={isPending} onClick={submitCheckout} className={buttonStyles({ variant: "primary", size: "lg" })}>
          {isPending ? "Preparation..." : "S'abonner maintenant"}
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm leading-7 text-stone-300">
        <p>Le backend cible CinetPay pour servir Orange Money, MTN Money, Moov Money et la carte bancaire.</p>
        {feedback ? <p className="mt-2 text-amber-100">{feedback}</p> : null}
      </div>
    </div>
  );
}
