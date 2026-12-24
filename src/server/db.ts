import { PrismaClient } from "@prisma/client";
import { env } from "@/env";

// 1. Definição da Variável Global (com nome novo para limpar cache)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// 2. Criação do Cliente (db)
export const db = globalForPrisma.prisma ??
  new PrismaClient({
    log: env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

// 3. Salvamento na Global (para não criar várias conexões no reload)
if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;
