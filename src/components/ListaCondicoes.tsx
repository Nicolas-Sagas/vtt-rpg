"use client"; // Importante pois usaremos useState

import { useState } from "react";
import { api } from "@/trpc/react";

export default function ListaCondicoes() {
  // 1. Buscando os dados do Backend
  const { data: condicoes, isLoading } = api.condicao.getAll.useQuery();

  // 2. Estados para os Filtros
  const [buscaNome, setBuscaNome] = useState("");
  const [filtroTier, setFiltroTier] = useState("Todos");
  const [filtroCusto, setFiltroCusto] = useState("Todos");

  if (isLoading) return <div className="text-white">Carregando grimório...</div>;
  if (!condicoes) return <div className="text-red-500">Nenhuma condição encontrada.</div>;

  // 3. Lógica Inteligente para extrair opções únicas (para não hardcodar)
  // Isso cria arrays tipo ["Caveira", "Verde"] e [0, 1, 2, 3] baseados no que existe no banco
  const tiersUnicos = Array.from(new Set(condicoes.map((c) => c.tier))).sort();
  const custosUnicos = Array.from(new Set(condicoes.map((c) => c.custoPM))).sort((a, b) => a - b);

  // 4. A Mágica da Filtragem (Acontece em tempo real)
  const condicoesFiltradas = condicoes.filter((condicao) => {
    // Filtro de Nome (Case insensitive)
    const matchNome = condicao.nome.toLowerCase().includes(buscaNome.toLowerCase());
    
    // Filtro de Tier
    const matchTier = filtroTier === "Todos" || condicao.tier === filtroTier;
    
    // Filtro de Custo (converte para string para comparar com o select)
    const matchCusto = filtroCusto === "Todos" || condicao.custoPM.toString() === filtroCusto;

    return matchNome && matchTier && matchCusto;
  });

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      
      {/* --- BARRA DE PESQUISA --- */}
      <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-lg mb-6 flex flex-col md:flex-row gap-4 items-end">
        
        {/* Input: Nome */}
        <div className="flex-1 w-full">
          <label className="text-xs text-neutral-400 font-bold uppercase mb-1 block">Buscar por Nome</label>
          <input
            type="text"
            placeholder="Ex: Sangramento..."
            value={buscaNome}
            onChange={(e) => setBuscaNome(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-700 text-white p-2 rounded focus:border-purple-500 focus:outline-none"
          />
        </div>

        {/* Select: Tier */}
        <div className="w-full md:w-48">
          <label className="text-xs text-neutral-400 font-bold uppercase mb-1 block">Filtrar Tier</label>
          <select
            value={filtroTier}
            onChange={(e) => setFiltroTier(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-700 text-white p-2 rounded focus:border-purple-500 focus:outline-none"
          >
            <option value="Todos">Todos os Tiers</option>
            {tiersUnicos.map((tier) => (
              <option key={tier} value={tier}>{tier}</option>
            ))}
          </select>
        </div>

        {/* Select: Custo */}
        <div className="w-full md:w-32">
          <label className="text-xs text-neutral-400 font-bold uppercase mb-1 block">Custo PM</label>
          <select
            value={filtroCusto}
            onChange={(e) => setFiltroCusto(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-700 text-white p-2 rounded focus:border-purple-500 focus:outline-none"
          >
            <option value="Todos">Todos</option>
            {custosUnicos.map((custo) => (
              <option key={custo} value={custo}>{custo} PM</option>
            ))}
          </select>
        </div>

        {/* Botão Limpar */}
        <button
          onClick={() => {
            setBuscaNome("");
            setFiltroTier("Todos");
            setFiltroCusto("Todos");
          }}
          className="px-4 py-2 bg-neutral-800 hover:bg-red-900/50 text-neutral-300 rounded border border-neutral-700 transition-colors"
        >
          Limpar
        </button>
      </div>

      {/* --- LISTA DE RESULTADOS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {condicoesFiltradas.length > 0 ? (
          condicoesFiltradas.map((condicao) => (
            <div key={condicao.id} className="bg-neutral-900 border border-neutral-800 p-4 rounded hover:border-purple-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-white">{condicao.nome}</h3>
                <span className={`text-xs px-2 py-1 rounded font-mono ${
                  condicao.tier.includes("Caveira") ? "bg-red-900/30 text-red-400" : "bg-blue-900/30 text-blue-400"
                }`}>
                  {condicao.tier}
                </span>
              </div>
              <p className="text-neutral-400 text-sm mb-3 h-10 overflow-hidden">{condicao.descricao}</p>
              <div className="text-xs text-purple-400 font-bold">
                Custo: {condicao.custoPM} PM
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-neutral-500">
            Nenhuma condição encontrada com esses filtros.
          </div>
        )}
      </div>
    </div>
  );
}