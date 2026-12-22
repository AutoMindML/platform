import { PrismaClient } from "@prisma/client";

import { env } from "@/env.mjs";

/**
 * Creates a Prisma client for `DATABASE_URL`. In development, it also logs the
 * queries and the warnings.
 */
export const createPrismaClient = () =>
  new PrismaClient({
    datasources: {
      db: {
        url: env.DATABASE_URL,
      },
    },
    log: env.NEXT_PUBLIC_NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
  });

/**
 * Prisma client that the whole server shares. Its database login is not limited
 * to one user, so each query must filter by the owner.
 */
export const prismaAdmin = globalThis.prisma ?? createPrismaClient();

if (env.NEXT_PUBLIC_NODE_ENV !== "production") {
  globalThis.prisma = prismaAdmin;
}
