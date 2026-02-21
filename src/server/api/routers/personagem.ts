import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const personagemRouter = createTRPCRouter({
  // --- 1. CRIAR ---
  create: publicProcedure
    .input(
      z.object({
        nome: z.string().min(1),
        origem: z.string(),
        classe: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.personagem.create({
        data: {
          nome: input.nome,
          origem: input.origem,
          classe: input.classe,
        },
      });
    }),

  // --- 2. LISTAR TODOS ---
  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.personagem.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),

  // --- 3. PEGAR UM PELO ID ---
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.db.personagem.findUnique({
        where: { id: input.id },
      });
    }),

  // --- 4. DELETAR ---
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.personagem.delete({
        where: { id: input.id },
      });
    }),

  // --- 5. ATUALIZAR (UPDATE) ---
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        nome: z.string(),
        origem: z.string(),
        classe: z.string(),
        // Atributos
        forca: z.number(),
        agilidade: z.number(),
        intelecto: z.number(),
        // Status
        pvAtual: z.number(),
        pvMax: z.number(),
        manaAtual: z.number(),
        manaMax: z.number(),
        peAtual: z.number(),
        peMax: z.number(),
        // Extras
        dadosExtras: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.personagem.update({
        where: { id: input.id },
        data: {
          nome: input.nome,
          origem: input.origem,
          classe: input.classe,
          forca: input.forca,
          agilidade: input.agilidade,
          intelecto: input.intelecto,
          pvAtual: input.pvAtual,
          pvMax: input.pvMax,
          manaAtual: input.manaAtual,
          manaMax: input.manaMax,
          peAtual: input.peAtual,
          peMax: input.peMax,
          dadosExtras: input.dadosExtras,
        },
      });
    }),
});