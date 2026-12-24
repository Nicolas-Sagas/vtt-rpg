import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const itemRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ nome: z.string(), descricao: z.string(), peso: z.string(), valor: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.item.create({ data: input });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.item.findMany({ orderBy: { nome: "asc" } });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.item.delete({ where: { id: input.id } });
    }),
});