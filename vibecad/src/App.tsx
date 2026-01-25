import { useEffect, useState, useCallback } from 'react'
import { Viewport } from './components/Viewport';
import { PromptInput } from './components/PromptInput';
import { ApiKeyInput } from './components/ApiKeyInput';
import { ModelSelector } from './components/ModelSelector';
import { useCadEngine } from './hooks/useCadEngine';
import { useVibeService } from './hooks/useVibeService';

function App() {
  const { status, error: cadError, mesh, runScript } = useCadEngine();
  const { code, isGenerating, error: aiError, generate } = useVibeService();
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');

  // When AI generates code, send it to the CAD engine
  useEffect(() => {
    if (code && (status === 'Ready' || status === 'Idle')) {
      runScript(code);
    }
  }, [code, status, runScript]);

  const handleGenerate = useCallback((prompt: string) => {
    generate(prompt, apiKey, selectedModel);
  }, [generate, apiKey, selectedModel]);

  const isEngineReady = status === 'Ready' || status === 'Idle';
  const currentError = aiError || cadError;

  return (
    <div className="flex flex-col h-screen w-full bg-[#0a0a0a] text-white font-sans selection:bg-purple-500/30">
      <header className="h-14 px-6 border-b border-white/10 flex justify-between items-center bg-black/40 backdrop-blur-md fixed w-full top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-lg">✨</span>
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
            VIBECAD
          </h1>
        </div>
        <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs backdrop-blur-sm">
          <div className={`w-2 h-2 rounded-full ${currentError ? "bg-red-500 animate-pulse" : "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]"}`} />
          <span className="text-gray-400 font-medium tracking-wide uppercase text-[10px]">
            {currentError ? "SYSTEM ERROR" : status.toUpperCase()}
          </span>
        </div>
      </header>
      <main className="flex-1 flex relative pt-14">
        <div className="flex-1 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)] relative">
          <Viewport mesh={mesh} />
          {!mesh && !isGenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-4xl opacity-50">🧊</span>
              </div>
              <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">Ready to Vibe</p>
            </div>
          )}
        </div>
        <aside className="w-[400px] border-l border-white/10 bg-[#0f0f0f]/95 backdrop-blur-xl flex flex-col gap-6 p-6 shadow-2xl z-40">
          <div className="flex-1 overflow-y-auto space-y-6 scrollbar-hide">
            
            {/* Model Selector Section */}
            <div>
              <ModelSelector 
                selectedModel={selectedModel} 
                onModelChange={setSelectedModel} 
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-sm tracking-wide text-gray-300 flex items-center gap-2">
                  <span className="text-blue-400">●</span> PROMPT
                </h2>
              </div>
              <PromptInput 
                onSubmit={handleGenerate} 
                isGenerating={isGenerating}
                disabled={!isEngineReady || !apiKey}
              />
            </div>
            
            {currentError && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-2 text-red-400 mb-2">
                  <span className="text-lg">⚠️</span>
                  <span className="font-semibold text-xs uppercase tracking-wide">Error</span>
                </div>
                <p className="text-xs text-red-300/80 leading-relaxed font-mono">{currentError}</p>
              </div>
            )}

            {code && (
              <div className="group relative">
                <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Generated Code</h3>
                <div className="relative">
                  <pre className="p-4 bg-black/50 border border-white/10 rounded-xl text-[10px] text-blue-200/80 font-mono leading-relaxed overflow-x-auto max-h-[300px] overflow-y-auto shadow-inner custom-scrollbar">
                    {code}
                  </pre>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="px-2 py-1 bg-white/10 rounded text-[9px] text-white">PYTHON</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
            <ApiKeyInput onApiKeyChange={setApiKey} />
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App

