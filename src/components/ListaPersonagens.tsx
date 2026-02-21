"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";

interface ListaPersonagensProps {
  onSelect: (id: string) => void;
}

export default function ListaPersonagens({ onSelect }: ListaPersonagensProps) {
  const utils = api.useUtils();
  const { data: personagens } = api.personagem.getAll.useQuery();

  const createPersonagem = api.personagem.create.useMutation({ 
    onSuccess: () => utils.personagem.getAll.invalidate() 
  });
  
  const delPersonagem = api.personagem.delete.useMutation({ 
    onSuccess: () => utils.personagem.getAll.invalidate() 
  });

  const handleCreate = () => {
    const nome = prompt("Nome do Agente:");
    if (nome) createPersonagem.mutate({ nome, origem: "GERADOR", classe: "VANGUARDA" });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Meus Agentes</h2>
          <p className="text-neutral-400">Gerencie os personagens da campanha.</p>
        </div>
        <Button onClick={handleCreate} className="bg-purple-600 hover:bg-purple-700 text-white">
          <PlusCircle className="mr-2 h-4 w-4" /> Novo Agente
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {personagens?.map((char) => (
          <Card 
            key={char.id} 
            onClick={() => onSelect(char.id)}
            className="bg-neutral-900 border-neutral-800 hover:border-purple-500/50 cursor-pointer transition-all hover:translate-y-[-2px] group"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex justify-between text-neutral-200">
                {char.nome}
                <Badge variant="outline" className="text-xs font-normal text-neutral-400 border-neutral-700">
                  Nvl {char.nivel || 1}
                </Badge>
              </CardTitle>
              <CardDescription>{char.classe} — {char.origem}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {/* Barra de Vida */}
                <div className="flex justify-between text-xs text-neutral-400 mb-1">
                  <span>PV: {char.pvAtual}/{char.pvMax}</span>
                  <span>{Math.round((char.pvAtual/char.pvMax)*100)}%</span>
                </div>
                <div className="h-2 w-full bg-neutral-950 rounded-full overflow-hidden border border-neutral-800">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      (char.pvAtual/char.pvMax) < 0.3 ? "bg-red-600" : "bg-green-600"
                    }`} 
                    style={{ width: `${(char.pvAtual/char.pvMax)*100}%` }}
                  />
                </div>
                
                {/* Botão Excluir (Só aparece no hover) */}
                <div className="pt-2 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-red-900 hover:text-red-500 hover:bg-red-950/20 h-6 text-xs"
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      if(confirm("Apagar agente definitivamente?")) delPersonagem.mutate({id: char.id}) 
                    }}
                  >
                    Excluir
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}