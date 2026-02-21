import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const magiaRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ nome: z.string().min(1), custo: z.string(), descricao: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.magia.create({ data: input });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.magia.findMany({ orderBy: { nome: "asc" } });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.magia.delete({ where: { id: input.id } });
    }),
});