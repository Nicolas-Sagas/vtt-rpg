import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

// Seus imports (Garanta que os caminhos estão certos)
import { personagemRouter } from "@/server/api/routers/personagem";
import { monstroRouter } from "@/server/api/routers/monstro";
import { efeitoRouter } from "@/server/api/routers/efeito";
import { talentoRouter } from "@/server/api/routers/talento";
import { itemRouter } from "@/server/api/routers/item";
import { condicaoRouter } from "@/server/api/routers/condicao";
import { fichaRouter } from "@/server/api/routers/ficha";

// A definição da API Principal
export const appRouter = createTRPCRouter({
  personagem: personagemRouter,
  monstro: monstroRouter,
  efeito: efeitoRouter,
  talento: talentoRouter,
  item: itemRouter,
  condicao: condicaoRouter,
  ficha: fichaRouter,
});

// Tipagem para o Frontend (Essencial para o autocomplete funcionar)
export type AppRouter = typeof appRouter;

// Fábrica de chamadas do Servidor (Mantenha isso!)
export const createCaller = createCallerFactory(appRouter);