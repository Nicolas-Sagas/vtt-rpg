"use client";

import { api } from "@/trpc/react";

export default function ListaMonstros() {
  const utils = api.useUtils();
  const { data: monstros, isLoading } = api.monstro.getAll.useQuery();
  
  const createMonstro = api.monstro.create.useMutation({
    onSuccess: () => utils.monstro.getAll.invalidate(),
  });
  
  const delMonstro = api.monstro.delete.useMutation({
    onSuccess: () => utils.monstro.getAll.invalidate(),
  });

  const handleCreate = () => {
    const nome = prompt("Nome do Monstro:");
    if (!nome) return;
    const nd = prompt("ND (Nível de Desafio):", "VD 1");
    const tipo = prompt("Tipo (Morto-vivo, Fera...):", "Criatura");
    
    createMonstro.mutate({ 
      nome, 
      nd: nd ?? "VD 1", 
      tipo: tipo ?? "Criatura" 
    });
  };

  if (isLoading) return <div className="text-gray-500 animate-pulse">Invocando bestiário...</div>;

  return (
    <div className="bg-[#111] border border-neutral-800 rounded-xl p-5">
      <div className="flex justify-between items-center mb-4 border-b border-neutral-800 pb-2">
        <h2 className="text-xl font-bold text-white">Bestiário</h2>
        <button onClick={handleCreate} className="bg-neutral-800 hover:bg-neutral-700 text-green-500 px-3 py-1 rounded text-sm">+ Novo</button>
      </div>

      <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto">
        {monstros?.length === 0 && <p className="text-gray-600 text-sm">Nenhum monstro registrado.</p>}
        
        {monstros?.map((m) => (
          <div key={m.id} className="flex justify-between items-center bg-[#0a0a0a] p-3 rounded border border-neutral-800 hover:border-red-900/30 group transition-colors">
            <div className="flex flex-col">
              <span className="font-bold text-gray-200">{m.nome}</span>
              <span className="text-xs text-red-400 font-mono">{m.tipo} — {m.nd}</span>
            </div>
            <button 
              onClick={() => confirm("Exterminar monstro?") && delMonstro.mutate({ id: m.id })}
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