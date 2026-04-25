import { NextRequest, NextResponse } from "next/server";

import { persistSessionCookie } from "@/lib/auth/server";
import { loginUser } from "@/lib/services/auth-service";

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as { email?: string; password?: string };

  if (!payload.email || !payload.password) {
    return NextResponse.json({ message: "Email et mot de passe requis." }, { status: 400 });
  }

  try {
    const result = await loginUser({
      email: payload.email,
      password: payload.password
    });

    await persistSessionCookie(result.token);

    return NextResponse.json({
      message: `Connexion reussie. Statut detecte : ${result.user.tier === "premium" ? "Premium" : "Gratuit"}.`,
      redirectTo: result.redirectTo,
      user: result.user
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Connexion impossible.";
    const normalizedMessage =
      message === "INVALID_CREDENTIALS"
        ? "Email ou mot de passe incorrect."
        : message === "DATABASE_NOT_CONFIGURED"
          ? "Configurez PostgreSQL et Prisma pour activer la connexion."
          : message;

    return NextResponse.json({ message: normalizedMessage }, { status: 401 });
  }
}
