import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const dadosEditaveis = z
  .object({
    nome: z.string().min(1),
    origem: z.string(),
    classe: z.string(),
    nivel: z.number().int(),
    // Atributos
    forca: z.number().int(),
    agilidade: z.number().int(),
    intelecto: z.number().int(),
    vigor: z.number().int(),
    presenca: z.number().int(),
    // Status
    pvAtual: z.number().int(),
    pvMax: z.number().int(),
    manaAtual: z.number().int(),
    manaMax: z.number().int(),
    peAtual: z.number().int(),
    peMax: z.number().int(),
    defesa: z.number().int(),
    // Extras
    dadosExtras: z.string(),
  })
  .partial()
  .strict();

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

  // --- 5. ATUALIZAR (só os campos enviados) ---
  update: publicProcedure
    .input(z.object({ id: z.string(), data: dadosEditaveis }))
    .mutation(({ ctx, input }) => {
      return ctx.db.personagem.update({
        where: { id: input.id },
        data: input.data,
      });
    }),
});
