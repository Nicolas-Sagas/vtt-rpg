import { PrismaClient } from "@prisma/client";
import { env } from "@/env";

// 1. Definição da Variável Global (com nome novo para limpar cache)
const globalForPrisma = globalThis as unknown as {
  prismaNew: PrismaClient | undefined;
};

// 2. Criação do Cliente (db)
export const db = globalForPrisma.prismaNew ??
  new PrismaClient({
    log: env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

// 3. Salvamento na Global (para não criar várias conexões no reload)
if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;

// 4. AGORA SIM: Log de Diagnóstico (Só roda depois que 'db' existe)
// Esse log vai aparecer no seu terminal assim que o servidor ligar
console.log("========================================");
// eslint-disable-next-line @typescript-eslint/no-explicit-any
console.log("🔍 TABELAS CARREGADAS PELO PRISMA:", Object.keys(db as any));
console.log("========================================");