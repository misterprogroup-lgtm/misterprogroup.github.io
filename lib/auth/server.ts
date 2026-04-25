import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

import { getPrismaClient } from "@/lib/db";
import { sessionPayloadFromUser, signSessionToken, verifySessionToken } from "@/lib/auth/jwt";
import type { SessionUser } from "@/lib/types";

export const SESSION_COOKIE_NAME = "ngowamix_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function normalizeSessionUser(input: {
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

export async function createSessionToken(user: SessionUser) {
  return signSessionToken(sessionPayloadFromUser(user, SESSION_TTL_SECONDS));
}

export async function persistSessionCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

async function refreshSessionUser(sessionUser: SessionUser) {
  const prisma = getPrismaClient();

  if (!prisma) {
    return sessionUser;
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      tier: true,
      tokenVersion: true,
      isActive: true
    }
  });

  if (!user || !user.isActive || user.tokenVersion !== sessionUser.tokenVersion) {
    return null;
  }

  return normalizeSessionUser(user);
}

export async function getOptionalSessionUser() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    return null;
  }

  const payload = await verifySessionToken(sessionToken);

  if (!payload) {
    return null;
  }

  return refreshSessionUser({
    id: payload.sub,
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName,
    role: payload.role,
    tier: payload.tier,
    tokenVersion: payload.tokenVersion
  });
}

export async function requireSessionUser() {
  const user = await getOptionalSessionUser();

  if (!user) {
    redirect("/connexion");
  }

  return user;
}

export async function requireAdminUser() {
  const user = await requireSessionUser();

  if (user.role !== "admin") {
    redirect("/connexion");
  }

  return user;
}

export async function getSessionUserFromRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const payload = await verifySessionToken(token);

  if (!payload) {
    return null;
  }

  return refreshSessionUser({
    id: payload.sub,
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName,
    role: payload.role,
    tier: payload.tier,
    tokenVersion: payload.tokenVersion
  });
}
