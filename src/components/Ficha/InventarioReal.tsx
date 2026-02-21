"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Plus, Trash2, Backpack, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function InventarioReal({ personagemId }: { personagemId: string }) {
  const utils = api.useUtils();

  // 1. Busca Mochila do Personagem
  const { data: meusItens } = api.ficha.getInventario.useQuery({ personagemId });
  
  // 2. Busca Catálogo Global (Aquele router antigo de Item)
  const { data: itensGlobais } = api.item.getAll.useQuery();

  // 3. Mutação de Adicionar (Clonar)
  const adicionar = api.ficha.adicionarItem.useMutation({
    onSuccess: () => utils.ficha.getInventario.invalidate({ personagemId }),
  });

  // 4. Mutação de Remover (Deletar da Mochila)
  const remover = api.ficha.removerItem.useMutation({
    onSuccess: () => utils.ficha.getInventario.invalidate({ personagemId }),
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[500px]">
      
      {/* --- COLUNA 1: MINHA MOCHILA (Instâncias) --- */}
      <Card className="bg-neutral-900 border-neutral-800 flex flex-col overflow-hidden">
        <div className="p-3 border-b border-neutral-800 bg-neutral-950 flex items-center gap-2">
          <Backpack className="text-purple-500 h-5 w-5" />
          <h3 className="font-bold text-white">Meu Inventário</h3>
        </div>
        
        <ScrollArea className="flex-1 p-3">
          {meusItens?.length === 0 && (
            <div className="text-center text-neutral-500 mt-10 text-sm">Mochila vazia.</div>
          )}
          
          <div className="space-y-2">
            {meusItens?.map((item) => (
              <div key={item.id} className="bg-neutral-950 p-3 rounded border border-neutral-800 flex justify-between items-center group">
                <div>
                  <div className="font-bold text-neutral-200">{item.nome}</div>
                  <div className="text-xs text-neutral-500 flex gap-2">
                     <Badge variant="outline" className="text-[10px] h-5 border-neutral-700">{item.peso}kg</Badge>
                     <span>{item.valor}</span>
                  </div>
                </div>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="text-red-900 hover:text-red-500 hover:bg-red-900/10"
                  onClick={() => remover.mutate({ id: item.id })}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* --- COLUNA 2: CATÁLOGO (Templates) --- */}
      <Card className="bg-neutral-900 border-neutral-800 flex flex-col overflow-hidden opacity-90">
        <div className="p-3 border-b border-neutral-800 bg-neutral-950 flex items-center gap-2">
          <BookOpen className="text-yellow-500 h-5 w-5" />
          <h3 className="font-bold text-white">Compêndio Global</h3>
        </div>

        <ScrollArea className="flex-1 p-3 bg-neutral-950/30">
          <div className="space-y-2">
            {itensGlobais?.map((global) => (
              <div key={global.id} className="flex justify-between items-center p-2 rounded border border-transparent hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-colors cursor-pointer"
                   onClick={() => adicionar.mutate({ personagemId, itemGlobalId: global.id })}
              >
                <div className="text-sm text-neutral-400">{global.nome}</div>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-green-500">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

    </div>
  );
}