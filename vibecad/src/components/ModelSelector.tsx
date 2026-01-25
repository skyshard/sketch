import { useState } from 'react';

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

const MODELS = [
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
  { id: 'gemini-3-flash', name: 'Gemini 3 Flash' },
];

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-20">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 block">
        Model
      </label>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-gray-300 hover:border-white/20 transition-colors focus:outline-none focus:border-blue-500/50"
        >
          <span className="truncate">
            {MODELS.find(m => m.id === selectedModel)?.name || selectedModel}
          </span>
          <span className="text-gray-500 ml-2">▼</span>
        </button>

        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full left-0 w-full mt-1 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-xl overflow-hidden z-20 max-h-48 overflow-y-auto">
              {MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => {
                    onModelChange(model.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-white/5 transition-colors ${
                    selectedModel === model.id ? 'text-blue-400 bg-blue-500/10' : 'text-gray-400'
                  }`}
                >
                  {model.name}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
