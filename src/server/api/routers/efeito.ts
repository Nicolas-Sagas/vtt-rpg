import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const efeitoRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ nome: z.string().min(1), regra: z.string(), descricao: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.efeito.create({ data: input });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.efeito.findMany({ orderBy: { nome: "asc" } });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.efeito.delete({ where: { id: input.id } });
    }),
});

