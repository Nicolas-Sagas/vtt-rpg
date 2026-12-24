"use client";

import { useState } from "react";
import { api } from "@/trpc/react";

// --- COMPONENTES MODULARES (Tudo separado!) ---
import PersonagemFicha, { type PersonagemDB } from "@/components/PersonagemFicha";
import ListaPersonagens from "@/components/ListaPersonagens"; // <--- NOVO
import ListaCondicoes from "@/components/ListaCondicoes";
import ListaMonstros from "@/components/ListaMonstros";
import ListaTalentos from "@/components/ListaTalentos";
import ListaItens from "@/components/ListaItens";

// --- UI IMPORTS ---
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Skull, Sword, ScrollText, Backpack, Zap } from "lucide-react";

export default function Home() {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const utils = api.useUtils();

  // Busca o personagem completo SOMENTE se tiver um ID selecionado
  const { data: fullCharacter } = api.personagem.getById.useQuery(
    { id: selectedCharId ?? "" }, 
    { enabled: !!selectedCharId }
  );

  // MODO 1: FICHA DE PERSONAGEM (Tela Cheia)
  if (selectedCharId && fullCharacter) {
    return (
      <PersonagemFicha 
        characterData={fullCharacter as PersonagemDB} 
        onBack={() => {
          setSelectedCharId(null);
          void utils.personagem.getAll.invalidate();
        }} 
      />
    );
  }

  // MODO 2: DASHBOARD (Tabs)
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 font-sans flex flex-col">
      
      {/* HEADER */}
      <header className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur sticky top-0 z-20 h-16 flex items-center px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-purple-900/20 shadow-lg">V</div>
          <h1 className="text-xl font-bold text-neutral-100">VTT RPG</h1>
        </div>
      </header>

      {/* ÁREA PRINCIPAL */}
      <div className="max-w-7xl mx-auto w-full p-6 flex-1">
        <Tabs defaultValue="personagens" className="w-full space-y-6">
          
          {/* MENU DE NAVEGAÇÃO */}
          <TabsList className="bg-neutral-900 border border-neutral-800 p-1 w-full justify-start overflow-x-auto">
            <TabsTrigger value="personagens" className="px-4 py-2 data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Activity className="w-4 h-4 mr-2" /> Personagens
            </TabsTrigger>
            <TabsTrigger value="condicoes" className="px-4 py-2 data-[state=active]:bg-neutral-800">
              <Skull className="w-4 h-4 mr-2" /> Condições
            </TabsTrigger>
            <TabsTrigger value="monstros" className="px-4 py-2 data-[state=active]:bg-neutral-800">
              <Sword className="w-4 h-4 mr-2" /> Bestiário
            </TabsTrigger>
            <TabsTrigger value="talentos" className="px-4 py-2 data-[state=active]:bg-neutral-800">
              <ScrollText className="w-4 h-4 mr-2" /> Talentos
            </TabsTrigger>
            <TabsTrigger value="itens" className="px-4 py-2 data-[state=active]:bg-neutral-800">
              <Backpack className="w-4 h-4 mr-2" /> Arsenal
            </TabsTrigger>
            <TabsTrigger value="efeitos" className="px-4 py-2 data-[state=active]:bg-neutral-800">
              <Zap className="w-4 h-4 mr-2" /> Regras
            </TabsTrigger>
          </TabsList>

          {/* CONTEÚDO DAS ABAS (Limpo e Delegado) */}
          <TabsContent value="personagens" className="focus-visible:outline-none">
            <ListaPersonagens onSelect={setSelectedCharId} />
          </TabsContent>

          <TabsContent value="condicoes" className="focus-visible:outline-none">
            <ListaCondicoes />
          </TabsContent>

          <TabsContent value="monstros" className="focus-visible:outline-none">
            <ListaMonstros />
          </TabsContent>

          <TabsContent value="talentos" className="focus-visible:outline-none">
            <ListaTalentos />
          </TabsContent>

          <TabsContent value="itens" className="focus-visible:outline-none">
            <ListaItens />
          </TabsContent>

          <TabsContent value="efeitos" className="focus-visible:outline-none">
            <div className="text-center py-20 text-neutral-500 border border-dashed border-neutral-800 rounded-lg">
              🚧 Área de Regras e Efeitos em construção...
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </main>
  );
}