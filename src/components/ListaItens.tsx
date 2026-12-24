"use client";

import { api } from "@/trpc/react";

export default function ListaItens() {
  const utils = api.useUtils();
  const { data: itens, isLoading } = api.item.getAll.useQuery();

  const createItem = api.item.create.useMutation({
    onSuccess: () => utils.item.getAll.invalidate(),
  });

  const delItem = api.item.delete.useMutation({
    onSuccess: () => utils.item.getAll.invalidate(),
  });

  const handleCreate = () => {
    const nome = prompt("Nome do Item:");
    if (!nome) return;
    const valor = prompt("Valor (ex: T$ 50):", "T$ 0");
    const peso = prompt("Peso (kg):", "1");
    
    createItem.mutate({ 
        nome, 
        descricao: "Item novo", 
        valor: valor ?? "T$ 0",
        peso: peso?.trim() ? peso.trim() : "0"
    });
  };

  if (isLoading) return <div className="text-gray-500 animate-pulse">Abrindo baú...</div>;

  return (
    <div className="bg-[#111] border border-neutral-800 rounded-xl p-5">
      <div className="flex justify-between items-center mb-4 border-b border-neutral-800 pb-2">
        <h2 className="text-xl font-bold text-white">Arsenal & Itens</h2>
        <button onClick={handleCreate} className="bg-neutral-800 hover:bg-neutral-700 text-green-500 px-3 py-1 rounded text-sm">+ Novo</button>
      </div>

      <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto">
        {itens?.map((i) => (
          <div key={i.id} className="flex justify-between items-center bg-[#0a0a0a] p-3 rounded border border-neutral-800 hover:border-yellow-900/30 group">
            <div className="flex flex-col">
              <span className="font-bold text-gray-200">{i.nome}</span>
              <div className="flex gap-3 text-xs text-yellow-600/80 font-mono">
                 <span>💰 {i.valor}</span>
                 <span>⚖️ {i.peso}kg</span>
              </div>
            </div>
            <button 
              onClick={() => confirm("Descartar item?") && delItem.mutate({ id: i.id })}
              className="text-neutral-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}