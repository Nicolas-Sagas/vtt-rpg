import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const monstroRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ nome: z.string().min(1), nd: z.string(), tipo: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.monstro.create({
        data: { ...input, dadosExtras: JSON.stringify({ ataques: [] }) }
      });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.monstro.findMany({ orderBy: { createdAt: "desc" } });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.monstro.delete({ where: { id: input.id } });
    }),
    
  // Vamos precisar do Update depois para editar a ficha do monstro
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.db.monstro.findUnique({ where: { id: input.id } });
    }),
});