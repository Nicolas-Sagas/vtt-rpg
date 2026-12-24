"use client";

import { useState } from "react";
import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, Save, Shield, Backpack, ScrollText, Skull, Sword, Ghost } from "lucide-react";

// --- SUB-COMPONENTES DA FICHA ---
import { AtributosCard } from "./Ficha/AtributosCard";
import { BarraVida } from "./Ficha/BarraVida";

// --- LISTAS GLOBAIS (Reutilização de Código) ---
import ListaItens from "@/components/ListaItens";
import ListaTalentos from "@/components/ListaTalentos";
import ListaCondicoes from "@/components/ListaCondicoes";
import ListaMonstros from "@/components/ListaMonstros";
import { InventarioReal } from "./Ficha/InventarioReal";

// Tipagem
export type PersonagemDB = {
  id: string;
  nome: string;
  classe: string;
  origem: string;
  nivel: number;
  forca: number;
  agilidade: number;
  intelecto: number;
  vigor: number;
  presenca: number;
  pvAtual: number;
  pvMax: number;
  manaAtual: number;
  manaMax: number;
  defesa: number;
  dadosExtras: string; 
};

export default function PersonagemFicha({ 
  characterData, 
  onBack 
}: { 
  characterData: PersonagemDB; 
  onBack: () => void;
}) {
  const [char, setChar] = useState(characterData);
  const [hasChanges, setHasChanges] = useState(false);

  const utils = api.useUtils();
  const updateMutation = api.personagem.update.useMutation({
    onSuccess: () => {
      setHasChanges(false);
      void utils.personagem.getAll.invalidate();
      void utils.personagem.getById.invalidate({ id: characterData.id });
    },
  });

  const handleChange = <K extends keyof PersonagemDB>(
    field: K,
    value: PersonagemDB[K],
  ) => {
    setChar((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    updateMutation.mutate({
      id: char.id,
      data: {
        nome: char.nome,
        classe: char.classe,
        nivel: char.nivel,
        forca: char.forca,
        agilidade: char.agilidade,
        intelecto: char.intelecto,
        vigor: char.vigor,
        presenca: char.presenca,
        pvAtual: char.pvAtual,
        pvMax: char.pvMax,
        manaAtual: char.manaAtual,
        manaMax: char.manaMax,
        defesa: char.defesa,
      },
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 animate-in fade-in duration-500">
      
      {/* --- HEADER DE NAVEGAÇÃO --- */}
      <div className="max-w-6xl mx-auto flex items-center justify-between mb-6 border-b border-neutral-800 pb-4 sticky top-0 bg-black/90 z-20 backdrop-blur">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="text-neutral-400 hover:text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
          </Button>
          <div className="h-8 w-[1px] bg-neutral-800 hidden md:block" />
          <div>
            <Input 
              value={char.nome} 
              onChange={(e) => handleChange("nome", e.target.value)}
              className="text-2xl font-bold bg-transparent border-none text-white p-0 h-auto focus-visible:ring-0 w-[200px] md:w-[300px]"
            />
            <div className="flex gap-2 mt-1">
              <Badge variant="outline" className="text-neutral-400 border-neutral-700">{char.classe}</Badge>
              <Badge variant="secondary" className="bg-purple-900/50 text-purple-300">Nvl {char.nivel}</Badge>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleSave} 
          disabled={!hasChanges} 
          className={hasChanges ? "bg-green-600 hover:bg-green-700 animate-pulse" : "bg-neutral-800 text-neutral-500"}
        >
          <Save className="mr-2 h-4 w-4" />
          <span className="hidden md:inline">{hasChanges ? "Salvar Ficha" : "Salvo"}</span>
        </Button>
      </div>

      {updateMutation.isError && (
        <p role="alert" className="max-w-6xl mx-auto mb-6 text-sm text-red-400">
          Não foi possível salvar a ficha. Suas alterações continuam nesta tela; tente de novo.
        </p>
      )}

      {/* --- GRID PRINCIPAL --- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* COLUNA ESQUERDA: STATUS (Fixa) */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="bg-[#0f0f0f] border-neutral-800">
            <CardHeader className="pb-2"><CardTitle className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Vitais</CardTitle></CardHeader>
            <CardContent>
              <BarraVida 
                label="VIDA (PV)" 
                atual={char.pvAtual} 
                max={char.pvMax} 
                cor="bg-red-600" 
                onChange={(v) => handleChange("pvAtual", v)} 
              />
              <BarraVida 
                label="MANA (PM)" 
                atual={char.manaAtual} 
                max={char.manaMax} 
                cor="bg-blue-600" 
                onChange={(v) => handleChange("manaAtual", v)} 
              />
            </CardContent>
          </Card>

          <Card className="bg-[#0f0f0f] border-neutral-800">
             <CardHeader className="pb-2"><CardTitle className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Defesas</CardTitle></CardHeader>
             <CardContent className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-neutral-900/50 rounded-lg border border-neutral-800">
                   <Shield className="mx-auto h-6 w-6 text-neutral-400 mb-2" />
                   <Input 
                      type="number" 
                      className="text-2xl font-bold text-center bg-transparent border-none p-0 h-8 focus-visible:ring-0" 
                      value={char.defesa}
                      onChange={(e) => handleChange("defesa", parseInt(e.target.value) || 0)}
                   />
                   <div className="text-[10px] text-neutral-500 uppercase font-bold mt-1">Defesa</div>
                </div>
             </CardContent>
          </Card>
        </div>

        {/* COLUNA DIREITA: ABAS E LISTAS */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Componente Modular de Atributos */}
          <AtributosCard dados={char} onChange={handleChange} />

          {/* ABAS INTEGRADAS */}
          <Tabs defaultValue="inventario" className="w-full">
            <TabsList className="w-full bg-[#111] border border-neutral-800 p-1 justify-start overflow-x-auto h-auto">
              <TabsTrigger value="inventario" className="data-[state=active]:bg-neutral-800 gap-2">
                <Backpack className="h-4 w-4" /> Arsenal
              </TabsTrigger>
              <TabsTrigger value="talentos" className="data-[state=active]:bg-neutral-800 gap-2">
                <ScrollText className="h-4 w-4" /> Talentos
              </TabsTrigger>
              <TabsTrigger value="condicoes" className="data-[state=active]:bg-neutral-800 gap-2">
                <Skull className="h-4 w-4" /> Condições
              </TabsTrigger>
              <TabsTrigger value="bestiario" className="data-[state=active]:bg-neutral-800 gap-2">
                <Ghost className="h-4 w-4" /> Invocação
              </TabsTrigger>
            </TabsList>

            {/* CONTEÚDO DAS ABAS */}
            {/* Nota: Usamos ScrollArea para limitar a altura das listas dentro da ficha */}

            <TabsContent value="inventario" className="mt-4">
              {/* Passamos o ID do char para o inventário saber de quem carregar */}
              <InventarioReal personagemId={char.id} />
            </TabsContent>

            <TabsContent value="talentos" className="mt-4 animate-in slide-in-from-left-2 duration-300">
               <ListaTalentos />
            </TabsContent>

            <TabsContent value="condicoes" className="mt-4 animate-in slide-in-from-left-2 duration-300">
               <div className="border border-purple-900/20 rounded-xl overflow-hidden">
                  <ListaCondicoes />
               </div>
            </TabsContent>

            <TabsContent value="bestiario" className="mt-4 animate-in slide-in-from-left-2 duration-300">
               {/* Útil para Druidas ou Necromantes que invocam minions */}
               <ListaMonstros />
            </TabsContent>

          </Tabs>
        </div>

      </div>
    </div>
  );
}