import { NextRequest, NextResponse } from "next/server";

import { persistSessionCookie } from "@/lib/auth/server";
import { registerUser } from "@/lib/services/auth-service";

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  };

  if (!payload.firstName || !payload.lastName || !payload.email || !payload.password) {
    return NextResponse.json({ message: "Tous les champs sont requis." }, { status: 400 });
  }

  try {
    const result = await registerUser({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      password: payload.password
    });

    await persistSessionCookie(result.token);

    return NextResponse.json({
      message: "Inscription reussie. Votre compte gratuit est pret.",
      redirectTo: result.redirectTo,
      user: result.user
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Inscription impossible.";
    const normalizedMessage =
      message === "EMAIL_ALREADY_IN_USE"
        ? "Cet email est deja utilise sur NgowaMix."
        : message === "DATABASE_NOT_CONFIGURED"
          ? "Configurez PostgreSQL et Prisma pour activer l'inscription."
          : message;

    return NextResponse.json({ message: normalizedMessage }, { status: 400 });
  }
}
