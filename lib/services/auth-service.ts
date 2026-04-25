import { createSessionToken } from "@/lib/auth/server";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { requirePrismaClient } from "@/lib/db";
import type { AuthResult, SessionUser } from "@/lib/types";

type AuthPayload = {
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
};

function toSessionUser(input: {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "USER" | "ADMIN";
  tier: "FREE" | "PREMIUM";
  tokenVersion: number;
}): SessionUser {
  return {
    id: input.id,
    email: input.email,
    firstName: input.firstName,
    lastName: input.lastName,
    role: input.role === "ADMIN" ? "admin" : "user",
    tier: input.tier === "PREMIUM" ? "premium" : "free",
    tokenVersion: input.tokenVersion
  };
}

function redirectPathForUser(user: SessionUser) {
  return user.role === "admin" ? "/admin" : "/profil";
}

export async function loginUser(payload: AuthPayload): Promise<AuthResult> {
  const prisma = requirePrismaClient();
  const email = payload.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user || !user.isActive || !verifyPassword(payload.password, user.passwordHash)) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const sessionUser = toSessionUser(user);

  return {
    token: await createSessionToken(sessionUser),
    user: sessionUser,
    redirectTo: redirectPathForUser(sessionUser)
  };
}

export async function registerUser(payload: AuthPayload): Promise<AuthResult> {
  const prisma = requirePrismaClient();
  const email = payload.email.trim().toLowerCase();
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_IN_USE");
  }

  const user = await prisma.user.create({
    data: {
      firstName: payload.firstName?.trim() || "Nouveau",
      lastName: payload.lastName?.trim() || "Membre",
      email,
      passwordHash: hashPassword(payload.password),
      role: "USER",
      tier: "FREE",
      favoriteGenres: ["TRADI_MODERNE", "COUPE_DECALE"]
    }
  });

  const sessionUser = toSessionUser(user);

  return {
    token: await createSessionToken(sessionUser),
    user: sessionUser,
    redirectTo: redirectPathForUser(sessionUser)
  };
}
