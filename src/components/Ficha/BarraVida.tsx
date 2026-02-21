import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";

interface BarraVidaProps {
  label: string;
  atual: number;
  max: number;
  cor: string; // "bg-red-600" ou "bg-blue-600"
  onChange: (novoAtual: number) => void;
}

export function BarraVida({ label, atual, max, cor, onChange }: BarraVidaProps) {
  const porcentagem = Math.min(100, Math.max(0, (atual / max) * 100));

  return (
    <div className="space-y-2 mb-4">
      <div className="flex justify-between items-end">
        <span className="text-sm font-bold text-neutral-300">{label}</span>
        <span className="text-xs text-neutral-400 font-mono">{atual} / {max}</span>
      </div>
      
      {/* Barra visual usando Shadcn */}
      <Progress value={porcentagem} className="h-4 bg-neutral-900" indicatorColor={cor} />

      {/* Botões rápidos de Dano/Cura */}
      <div className="flex gap-2 justify-end mt-1">
        <Button size="icon" variant="outline" className="h-6 w-6 border-neutral-800" onClick={() => onChange(atual - 1)}>
          <Minus className="h-3 w-3" />
        </Button>
        <Button size="icon" variant="outline" className="h-6 w-6 border-neutral-800" onClick={() => onChange(atual + 1)}>
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}