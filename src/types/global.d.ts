import { createPrismaClient } from "@/server/db";

export {};

declare global {
  /** Prisma client that survives a hot reload in development. */
  var prisma: ReturnType<typeof createPrismaClient> | undefined;
}
