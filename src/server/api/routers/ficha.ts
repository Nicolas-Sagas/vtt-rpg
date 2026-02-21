import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const fichaRouter = createTRPCRouter({
  
  // 1. ADICIONAR ITEM (CLONAGEM)
  adicionarItem: publicProcedure
    .input(z.object({
      personagemId: z.string(),
      itemGlobalId: z.string(), // ID do item no "Livro"
    }))
    .mutation(async ({ ctx, input }) => {
      // A. Busca o item original no "Livro"
      const itemOriginal = await ctx.db.item.findUnique({
        where: { id: input.itemGlobalId },
      });

      if (!itemOriginal) throw new Error("Item não existe no compêndio.");

      // B. Cria uma CÓPIA na mochila do personagem
      return ctx.db.personagemItem.create({
        data: {
          personagemId: input.personagemId,
          nome: itemOriginal.nome,            // Copia o nome
          descricao: itemOriginal.descricao,  // Copia a descrição
          peso: itemOriginal.peso,            // Copia o peso
          valor: itemOriginal.valor,          // Copia o valor
          quantidade: 1,
        },
      });
    }),

  // 2. REMOVER ITEM (Só deleta da mochila)
  removerItem: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.personagemItem.delete({
        where: { id: input.id },
      });
    }),

  // 3. BUSCAR INVENTÁRIO (Lista o que o char tem)
  getInventario: publicProcedure
    .input(z.object({ personagemId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.personagemItem.findMany({
        where: { personagemId: input.personagemId },
        orderBy: { nome: "asc" },
      });
    }),
});