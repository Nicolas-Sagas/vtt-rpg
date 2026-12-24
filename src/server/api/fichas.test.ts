import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createCaller } from "@/server/api/root";
import { db } from "@/server/db";

// Usa o banco de DATABASE_URL. Só cria e apaga os próprios registros.
const api = createCaller({ db, headers: new Headers() });

describe("ficha de personagem", () => {
  let id: string;

  beforeAll(async () => {
    const criado = await api.personagem.create({
      nome: "Teste",
      origem: "Geração",
      classe: "Protetor",
    });
    id = criado.id;
  });
  afterAll(() => db.personagem.deleteMany({ where: { id } }));

  it("salva todos os campos editáveis da ficha", async () => {
    const data = {
      nome: "Iora",
      nivel: 2,
      forca: 3,
      agilidade: 4,
      intelecto: 5,
      vigor: 2,
      presenca: 2,
      pvAtual: 7,
      pvMax: 12,
      manaAtual: 6,
      manaMax: 11,
      defesa: 13,
    };
    await api.personagem.update({ id, data });

    expect(await api.personagem.getById({ id })).toMatchObject(data);
  });

  it("preserva os campos que não foram enviados", async () => {
    const antes = await api.personagem.getById({ id });
    await api.personagem.update({ id, data: { pvAtual: 1 } });

    expect(await api.personagem.getById({ id })).toMatchObject({
      nome: antes?.nome,
      origem: antes?.origem,
      peMax: antes?.peMax,
      pvAtual: 1,
    });
  });

  it("recusa campos desconhecidos em vez de ignorá-los", async () => {
    const data = { inexistente: 1 } as { pvAtual?: number };
    await expect(api.personagem.update({ id, data })).rejects.toThrow();
  });
});

describe("itens", () => {
  it("cria o item e copia para o inventário", async () => {
    const item = await api.item.create({
      nome: "Ioiô",
      descricao: "Item de teste",
      peso: "0.5",
      valor: "T$ 5",
    });
    const dono = await api.personagem.create({
      nome: "Dono",
      origem: "Geração",
      classe: "Protetor",
    });

    try {
      await api.ficha.adicionarItem({ personagemId: dono.id, itemGlobalId: item.id });
      const inventario = await api.ficha.getInventario({ personagemId: dono.id });
      expect(inventario).toMatchObject([{ nome: "Ioiô", peso: "0.5", quantidade: 1 }]);
    } finally {
      await db.personagem.delete({ where: { id: dono.id } });
      await db.item.delete({ where: { id: item.id } });
    }
  });
});
