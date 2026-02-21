import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const condicaoRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    // 1. Log para provar que o tRPC chegou aqui
    console.log("📢 TRPC: Tentando acessar a tabela 'condicao'...");

    // 2. Verificação de segurança manual
    // O Prisma converte 'model Condicao' para 'condicao' (camelCase)
    // Se você usar .Condicao (Maiúsculo) vai dar erro de undefined!
    if (!ctx.db.condicao) {
      console.error("❌ ERRO CRÍTICO: O Prisma não achou 'ctx.db.condicao'");
      console.log("Tabelas disponíveis:", Object.keys(ctx.db));
      throw new Error("A tabela Condicao não foi encontrada no Prisma Client.");
    }

    // 3. A busca real
    const condicoes = await ctx.db.condicao.findMany({
      orderBy: { nome: "asc" },
    });

    console.log(`✅ SUCESSO: Encontrei ${condicoes.length} condições.`);
    return condicoes;
  }),
});