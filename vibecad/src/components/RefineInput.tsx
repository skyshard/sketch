import { useState, type FormEvent } from 'react';

interface RefineInputProps {
  onRefine: (feedback: string) => void;
  disabled: boolean;
  hasCode: boolean;
}

export function RefineInput({ onRefine, disabled, hasCode }: RefineInputProps) {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (feedback.trim() && !disabled && hasCode) {
      onRefine(feedback.trim());
      setFeedback('');
    }
  };

  if (!hasCode) {
    return null;
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Make it taller, add a handle..."
        disabled={disabled}
        className="flex-1 px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!feedback.trim() || disabled}
        className="px-3 py-2 bg-purple-600/80 hover:bg-purple-500/80 disabled:bg-gray-600/50 text-white text-xs font-medium rounded-lg transition-colors disabled:cursor-not-allowed"
      >
        Refine
      </button>
    </form>
  );
}
