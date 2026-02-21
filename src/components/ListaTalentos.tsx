"use client";

import { api } from "@/trpc/react";

export default function ListaTalentos() {
  const utils = api.useUtils();
  const { data: talentos, isLoading } = api.talento.getAll.useQuery();

  const createTalento = api.talento.create.useMutation({
    onSuccess: () => utils.talento.getAll.invalidate(),
  });

  const delTalento = api.talento.delete.useMutation({
    onSuccess: () => utils.talento.getAll.invalidate(),
  });

  const handleCreate = () => {
    const nome = prompt("Nome do Talento:");
    if (!nome) return;
    const descricao = prompt("Descrição do efeito:");
    
    createTalento.mutate({ nome, descricao: descricao || "Sem descrição." });
  };

  if (isLoading) return <div className="text-gray-500 animate-pulse">Lendo pergaminhos...</div>;

  return (
    <div className="bg-[#111] border border-neutral-800 rounded-xl p-5">
      <div className="flex justify-between items-center mb-4 border-b border-neutral-800 pb-2">
        <h2 className="text-xl font-bold text-white">Talentos</h2>
        <button onClick={handleCreate} className="bg-neutral-800 hover:bg-neutral-700 text-green-500 px-3 py-1 rounded text-sm">+ Novo</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
        {talentos?.map((t) => (
          <div key={t.id} className="bg-[#0a0a0a] p-3 rounded border border-neutral-800 hover:border-blue-900/30 group relative">
            <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-gray-200">{t.nome}</span>
                <button 
                  onClick={() => confirm("Esquecer talento?") && delTalento.mutate({ id: t.id })}
                  className="text-neutral-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                >
                  ✖
                </button>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{t.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}