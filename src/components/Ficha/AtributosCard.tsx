import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const atributosList = [
  { key: "forca", label: "FORÇA" },
  { key: "agilidade", label: "AGILIDADE" },
  { key: "intelecto", label: "INTELECTO" },
] as const;

type Atributo = (typeof atributosList)[number]["key"];

interface AtributosProps {
  dados: Record<Atributo, number>;
  onChange: (campo: Atributo, valor: number) => void;
}

export function AtributosCard({ dados, onChange }: AtributosProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      {atributosList.map((attr) => (
        <Card key={attr.key} className="bg-neutral-900 border-neutral-800 text-center">
          <CardContent className="p-4 pt-6">
            <Label className="text-xs font-bold text-neutral-500 mb-2 block">{attr.label}</Label>
            <Input
              type="number"
              value={dados[attr.key]}
              onChange={(e) => onChange(attr.key, parseInt(e.target.value) || 0)}
              className="text-center text-2xl font-bold bg-transparent border-none text-purple-400 focus-visible:ring-0 h-10 p-0"
            />
            {/* Exemplo de Perícias simplificado */}
            <div className="text-[10px] text-neutral-600 mt-2 font-mono">
              PERÍCIAS +{dados[attr.key] * 2}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}