import { useState, useEffect } from 'react';
import { Trash2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ClearHistoryButtonProps {
  onClear: () => void;
  hasHistory: boolean;
  disabled?: boolean;
}

export function ClearHistoryButton({ onClear, hasHistory, disabled }: ClearHistoryButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (isConfirming) {
      const timer = setTimeout(() => setIsConfirming(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isConfirming]);

  if (!hasHistory) return null;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => {
        if (isConfirming) {
          onClear();
          setIsConfirming(false);
        } else {
          setIsConfirming(true);
        }
      }}
      disabled={disabled}
      className={`
        h-7 px-2 text-xs transition-all duration-200
        ${isConfirming
          ? "bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive"
          : "text-muted-foreground hover:text-foreground hover:bg-transparent"
        }
      `}
      aria-label={isConfirming ? "Confirm clear history" : "Clear history"}
    >
      {isConfirming ? (
        <>
          <AlertCircle className="h-3 w-3 mr-1.5" />
          Confirm?
        </>
      ) : (
        <>
          <Trash2 className="h-3 w-3 mr-1.5 opacity-70" />
          Clear
        </>
      )}
    </Button>
  );
}
