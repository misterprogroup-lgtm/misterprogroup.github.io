import { PrismaClient } from "@prisma/client";

import { isDatabaseConfigured } from "@/lib/env";

const globalForPrisma = globalThis as {
  prisma?: PrismaClient;
};

export function getPrismaClient() {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }

  return globalForPrisma.prisma;
}

export function requirePrismaClient() {
  const prisma = getPrismaClient();

  if (!prisma) {
    throw new Error("DATABASE_NOT_CONFIGURED");
  }

  return prisma;
}
