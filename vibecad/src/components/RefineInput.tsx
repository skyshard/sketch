import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Wand2 } from "lucide-react"
import { useState } from "react"

interface RefineInputProps {
  onRefine: (feedback: string) => void;
  disabled?: boolean;
  hasCode?: boolean;
}

export function RefineInput({ onRefine, disabled }: RefineInputProps) {
    const [value, setValue] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim()) {
            onRefine(value);
            setValue("");
        }
    }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Refine logic (e.g. 'make it taller')..."
        className="h-8 text-xs bg-background/50"
        disabled={disabled}
        aria-label="Refine model logic"
      />
      <Button 
        type="submit" 
        size="icon" 
        variant="secondary"
        className="h-8 w-8 shrink-0"
        disabled={disabled || !value.trim()}
        aria-label="Apply refinement"
        title="Apply refinement"
      >
        <Wand2 className="h-3.5 w-3.5" />
      </Button>
    </form>
  );
}
