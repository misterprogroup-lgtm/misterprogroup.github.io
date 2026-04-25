import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";
import { createCheckoutSession } from "@/lib/services/premium-service";
import type { CheckoutPayload } from "@/lib/types";

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as CheckoutPayload;
  const sessionUser = await getSessionUserFromRequest(request);

  if (!payload.planId || !payload.paymentMethodId || !payload.email) {
    return NextResponse.json({ message: "Informations de paiement incompletes." }, { status: 400 });
  }

  try {
    const session = await createCheckoutSession(payload, sessionUser);

    return NextResponse.json({
      message: session.paymentUrl
        ? "Paiement initialise. Redirection vers le guichet securise."
        : session.nextStep || "Session de paiement preparee.",
      redirectTo: session.paymentUrl,
      session
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Impossible de preparer le paiement.";
    const normalizedMessage =
      message === "USER_NOT_FOUND"
        ? "Aucun compte NgowaMix ne correspond a cet email. Inscrivez-vous ou connectez-vous d'abord."
        : message === "PLAN_NOT_FOUND"
          ? "Offre Premium introuvable."
          : message === "PAYMENT_METHOD_NOT_FOUND"
            ? "Methode de paiement introuvable."
            : message === "DATABASE_NOT_CONFIGURED"
              ? "Configurez PostgreSQL et Prisma avant d'activer les paiements."
              : message;

    return NextResponse.json({ message: normalizedMessage }, { status: 400 });
  }
}
