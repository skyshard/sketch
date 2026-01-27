import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Key, Eye, EyeOff } from "lucide-react"

interface ApiKeyInputProps {
  onApiKeyChange: (key: string) => void;
  initialValue?: string;
}

export function ApiKeyInput({ onApiKeyChange, initialValue = '' }: ApiKeyInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="space-y-2">
      <label
        htmlFor="api-key"
        className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer w-fit"
      >
        <Key className="h-3 w-3" />
        <span className="uppercase tracking-widest font-semibold">Gemini API Key</span>
      </label>
      <div className="relative">
        <Input
          id="api-key"
          type={isVisible ? "text" : "password"}
          placeholder="AIza..."
          defaultValue={initialValue}
          className="h-8 text-xs bg-background/50 pr-8"
          onChange={(e) => onApiKeyChange(e.target.value)}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-8 w-8 hover:bg-transparent text-muted-foreground"
          onClick={() => setIsVisible(!isVisible)}
          aria-label={isVisible ? "Hide API key" : "Show API key"}
        >
          {isVisible ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
        </Button>
      </div>
      <p className="text-[10px] text-muted-foreground/60">
        {initialValue ? '✓ Key saved in browser' : 'Key will be saved in browser storage'}
      </p>
    </div>
  );
}
