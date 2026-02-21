import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Começando a semear o banco de dados...");

  // Limpa efeitos antigos para não duplicar se rodar de novo
  await db.efeito.deleteMany();

  const efeitosBase = [
    // 1. DANO (Padrão)
    {
      nome: "Dano",
      key: "dano_padrao", // Variável para o VTT saber que isso tira vida
      descricao: "Causa ferimentos diretos no alvo.",
      regra: "1 PM = 2 Dano",
      multiplicador: 2.0,
      unidade: "Dano",
      maxPM: 5, // Limite alto
      custoFixo: 0
    },
    // 2. CURA (Regra: 1 PM = 2 PV, Max 5 PM)
    {
      nome: "Cura",
      key: "cura_alvo", // Variável para o VTT saber que isso sobe vida
      descricao: "Restaura pontos de vida do alvo.",
      regra: "2 PM = 2 PV (Máx 5 PM)",
      multiplicador: 1.0,
      unidade: "PV Recuperados",
      maxPM: 5, // <--- TRAVA DE 5 PM
      custoFixo: 2
    },
    // 3. ESCUDO (Regra: 1 PM = 2 PV, Max 5 PM)
    {
      nome: "Escudo",
      key: "escudo_temp",
      descricao: "Cria uma barreira temporária de energia.",
      regra: "2 PM = 2 PV Temp (Máx 5 PM)",
      multiplicador: 1.0,
      unidade: "PV de Escudo",
      maxPM: 5, // <--- TRAVA DE 5 PM
      custoFixo: 2
    },
    // 4. ALCANCE (Métrico)
    {
      nome: "Alcance (Metros)",
      key: "alcance_metros",
      descricao: "Aumenta a distância que a magia percorre.",
      regra: "1 PM = 3 Metros",
      multiplicador: 3.0,
      unidade: "Metros",
      maxPM: 1,
      custoFixo: 0
    },
    // 5. ALCANCE (Perceptivo) - Caso especial
    // Você disse: "2 PM para Perceptivo". Isso é um custo fixo.
    {
      nome: "Alcance (Perceptivo)",
      key: "alcance_perceptivo", // <--- A VARIÁVEL IMPORTANTE PRO VTT
      descricao: "O alcance se torna igual ao campo de visão do conjurador.",
      regra: "Custo Fixo: 2 PM",
      multiplicador: 0, // Não multiplica, é um estado ("Flag")
      unidade: "(Visual)",
      maxPM: 2,     // Trava em 2 PM
      custoFixo: 2  // Começa custando 2
    },

    // 6. AFLIÇÃO (Especial: Seleciona da lista de condições)
    {
      nome: "Aflição",
      key: "aflicao_select", // <--- A CHAVE MÁGICA
      descricao: "Impõe uma condição negativa ao alvo.",
      regra: "Custo Variável (Base 1 PM + Custo da Condição)",
      multiplicador: 0, // Não multiplica, o valor vem da condição
      unidade: "",
      maxPM: 99,
      custoFixo: 1      // Custo base para "conjurar" a aflição
    },

  ];

  for (const ef of efeitosBase) {
    await db.efeito.create({ data: ef });
  }

  // ... (código anterior dos Efeitos)

  // LIMPAR CONDIÇÕES ANTIGAS
  await db.condicao.deleteMany();

  // ... (código anterior dos Efeitos Base) ...

  console.log("💀 Semeando Condições e Aflições...");
  
  // Limpa para não duplicar
  await db.condicao.deleteMany();

  const condicoes = [
    // --- TIER 1 (Caveira / Verde) - Custo Médio 3 PM ---
    { nome: "Sangramento", tier: "💀", custoPM: 3, tipo: "Dano", descricao: "Perde 2 PV/turno. Requer medicina." },
    { nome: "Queimado", tier: "💀", custoPM: 3, tipo: "Dano", descricao: "Perde 2 PV/turno até apagar fogo." },
    { nome: "Hipotérmico", tier: "💀", custoPM: 3, tipo: "Dano", descricao: "Perde 1 PV/turno. Não recupera PE." },
    
    { nome: "Amedrontado", tier: "🟢", custoPM: 3, tipo: "Mental", descricao: "-2 Ataque. Não aproxima da fonte." },
    { nome: "Abalado", tier: "🟢", custoPM: 2, tipo: "Mental", descricao: "-2 Vontade e Iniciativa." },
    { nome: "Bêbado", tier: "🟢", custoPM: 2, tipo: "Mental", descricao: "Imune a Medo. -2 DES/INT." },
    
    { nome: "Lento", tier: "🟢", custoPM: 2, tipo: "Movimento", descricao: "Deslocamento cai pela metade." },
    { nome: "Agarrado", tier: "🟢", custoPM: 3, tipo: "Movimento", descricao: "Deslocamento 0. Preso por alguém." },
    
    { nome: "Ofuscado", tier: "🟢", custoPM: 3, tipo: "Sentidos", descricao: "-2 Percepção e Ataque à distância." },
    { nome: "Surdo", tier: "🟢", custoPM: 4, tipo: "Sentidos", descricao: "Falha em audição. Imune a sônico." },
    
    { nome: "Drenado", tier: "🟢", custoPM: 3, tipo: "Poder", descricao: "Custo de magias aumenta +1 PM." },
    { nome: "Debilitado", tier: "🟢", custoPM: 3, tipo: "Biológico", descricao: "-2 testes Físicos. Sem ação bônus." },

    // --- TIER 2 (Amarelo) - Custo Médio 4~6 PM ---
    { nome: "Necrose", tier: "💀", custoPM: 4, tipo: "Dano", descricao: "Cura recebida é reduzida pela metade." },
    { nome: "Sufocado", tier: "💀", custoPM: 5, tipo: "Dano", descricao: "Vigor rodadas, depois cai Inconsciente." },
    
    { nome: "Imóvel", tier: "🟡", custoPM: 4, tipo: "Movimento", descricao: "Deslocamento 0. Defesa -2." },
    { nome: "Caído", tier: "🟡", custoPM: 4, tipo: "Movimento", descricao: "Vantagem contra você no corpo-a-corpo." },
    { nome: "Amarrado", tier: "🟡", custoPM: 5, tipo: "Movimento", descricao: "Imóvel + Sem uso das mãos." },
    
    { nome: "Cego", tier: "🟡", custoPM: 5, tipo: "Sentidos", descricao: "Camuflagem total contra você." },
    { nome: "Alucinado", tier: "🟡", custoPM: 6, tipo: "Mental", descricao: "50% chance de atacar alvo errado." },
    { nome: "Compelido", tier: "🟡", custoPM: 6, tipo: "Mental", descricao: "Obrigado a realizar ação simples." },
    { nome: "Atordoado", tier: "🟡", custoPM: 6, tipo: "Mental", descricao: "Perde o turno. Não age." },
    
    { nome: "Nauseado", tier: "🟡", custoPM: 5, tipo: "Biológico", descricao: "Só 1 ação de movimento por turno." },
    { nome: "Sobrecarregado", tier: "🟡", custoPM: 6, tipo: "Poder", descricao: "Sofre metade do custo em Dano Real." },
    { nome: "Hackeado", tier: "🟡", custoPM: 6, tipo: "Tech", descricao: "Inimigo controla movimento/ataque." },

    // --- TIER 3 (Vermelho / Roxo) - Custo Alto 10+ PM ---
    { nome: "Paralisado", tier: "🔴", custoPM: 10, tipo: "Total", descricao: "Imóvel. Defesa 0. Crítico automático." },
    { nome: "Petrificado", tier: "🔴", custoPM: 10, tipo: "Total", descricao: "Virou pedra. Resistência a tudo. Não age." },
    { nome: "Inconsciente", tier: "🔴", custoPM: 8, tipo: "Total", descricao: "Apagado. Indefeso." },
    { nome: "Controlado", tier: "🔴", custoPM: 12, tipo: "Mental", descricao: "O inimigo escolhe suas ações." },
    { nome: "Suprimido", tier: "🔴", custoPM: 12, tipo: "Poder", descricao: "Sem mana e passivas. Vira 'humano'." },
  ];

  for (const c of condicoes) {
    await db.condicao.create({ data: c });
  }

  console.log("🌳 Banco de dados populado com sucesso!");
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });