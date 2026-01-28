import { Input } from "@/components/ui/input"
import { Key } from "lucide-react"

interface ApiKeyInputProps {
  onApiKeyChange: (key: string) => void;
  initialValue?: string;
}

export function ApiKeyInput({ onApiKeyChange, initialValue = '' }: ApiKeyInputProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor="gemini-api-key"
        className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer"
      >
        <Key className="h-3 w-3" />
        <span className="uppercase tracking-widest font-semibold">Gemini API Key</span>
      </label>
      <Input
        id="gemini-api-key"
        type="password"
        placeholder="AIza..."
        defaultValue={initialValue}
        className="h-8 text-xs bg-background/50"
        onChange={(e) => onApiKeyChange(e.target.value)}
      />
      <p className="text-[10px] text-muted-foreground/60">
        {initialValue ? '✓ Key saved in browser' : 'Key will be saved in browser storage'}
      </p>
    </div>
  );
}
