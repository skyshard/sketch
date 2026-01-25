import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Cpu } from "lucide-react"

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <div className="space-y-2">
       <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Cpu className="h-3 w-3" />
        <span className="uppercase tracking-widest font-semibold">Model</span>
      </div>
      <Select value={selectedModel} onValueChange={onModelChange}>
        <SelectTrigger className="h-8 text-xs bg-background/50">
          <SelectValue placeholder="Select Model" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="gemini-2.0-flash">Gemini 2.0 Flash</SelectItem>
          <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
