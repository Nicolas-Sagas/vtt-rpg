import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const talentoRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ nome: z.string().min(1), descricao: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.talento.create({ data: input });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.talento.findMany({ orderBy: { nome: "asc" } });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.talento.delete({ where: { id: input.id } });
    }),
});