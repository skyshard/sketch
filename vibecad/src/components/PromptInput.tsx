import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { SendIcon, Sparkles } from "lucide-react"

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isGenerating: boolean;
  disabled?: boolean;
}

export function PromptInput({ onSubmit, isGenerating, disabled }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (prompt.trim() && !isGenerating && !disabled) {
      onSubmit(prompt.trim());
      setPrompt(''); // Clear input after submit
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <label htmlFor="prompt-input" className="sr-only">Model description</label>
      <div className="relative overflow-hidden rounded-lg border bg-background focus-within:ring-1 focus-within:ring-ring">
        <Textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe a 3D model..."
          disabled={isGenerating || disabled}
          className="min-h-[120px] resize-none border-0 p-3 shadow-none focus-visible:ring-0"
        />
        <div className="flex items-center p-3 pt-0 justify-between">
           <span className="text-xs text-muted-foreground mr-auto">
             Enter to submit
           </span>
           <Button 
            type="submit" 
            size="sm" 
            disabled={!prompt.trim() || isGenerating || disabled}
            className="gap-2"
           >
             {isGenerating ? (
               <Sparkles className="h-4 w-4 animate-spin" />
             ) : (
                <>
                  Generate
                  <SendIcon className="h-3.5 w-3.5" />
                </>
             )}
           </Button>
        </div>
      </div>
    </form>
  );
}
