import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Trash2, AlertCircle } from "lucide-react";

interface ClearHistoryButtonProps {
  onClear: () => void;
  disabled?: boolean;
}

export function ClearHistoryButton({ onClear, disabled }: ClearHistoryButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (isConfirming) {
      const timer = setTimeout(() => setIsConfirming(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isConfirming]);

  const handleClick = () => {
    if (isConfirming) {
      onClear();
      setIsConfirming(false);
    } else {
      setIsConfirming(true);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      disabled={disabled}
      className={`
        text-xs transition-all duration-200
        ${isConfirming
          ? 'text-destructive hover:text-destructive hover:bg-destructive/10'
          : 'text-muted-foreground hover:text-foreground'}
      `}
    >
      {isConfirming ? (
        <>
          <AlertCircle className="h-3.5 w-3.5 mr-1.5" />
          Confirm?
        </>
      ) : (
        <>
          <Trash2 className="h-3.5 w-3.5 mr-1.5" />
          Clear
        </>
      )}
    </Button>
  );
}
