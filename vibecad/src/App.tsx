import { useEffect, useState, useCallback, useMemo } from 'react'
import { Viewport } from './components/Viewport';
import { PromptInput } from './components/PromptInput';
import { ApiKeyInput } from './components/ApiKeyInput';
import { ModelSelector } from './components/ModelSelector';
import { ChatHistory } from './components/ChatHistory';
import { RefineInput } from './components/RefineInput';
import { useCadEngine } from './hooks/useCadEngine';
import { useChat } from '@ai-sdk/react';
import { createGeminiFetch } from './lib/gemini-adapter';

function App() {
  const { status, error: cadError, mesh, runScript } = useCadEngine();
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
  const [currentCode, setCurrentCode] = useState<string | null>(null);

  // Callback when code is extracted from the stream
  const handleCodeGenerated = useCallback((code: string) => {
    setCurrentCode(code);
    // Code running is handled by effect below
  }, []);

  // Create the custom fetch adapter using useMemo to prevent recreation on every render
  // unless dependencies change.
  const customFetch = useMemo(() => {
    if (!apiKey) return undefined;
    return createGeminiFetch(apiKey, selectedModel, handleCodeGenerated);
  }, [apiKey, selectedModel, handleCodeGenerated]);

  // @ts-ignore - Ignoring strict types for useChat result to allow rapid iteration
  const { 
    messages, 
    isLoading, 
    error: aiError,
    append, 
    setMessages
  } = useChat({
    // @ts-ignore - Custom fetch injection not strictly typed in this version
    fetch: customFetch,
    onError: (err) => {
      console.error("Chat error:", err);
    }
  }) as any;

  // When AI generates code (updated in state), send it to CAD engine
  useEffect(() => {
    if (currentCode && (status === 'Ready' || status === 'Idle')) {
      runScript(currentCode);
    }
  }, [currentCode, status, runScript]);

  const handleGenerate = useCallback((prompt: string) => {
    if (!apiKey) return;
    append({ role: 'user', content: prompt });
  }, [append, apiKey]);

  const handleRefine = useCallback((feedback: string) => {
    if (!apiKey) return;
    append({ role: 'user', content: `Please update the code: ${feedback}` });
  }, [append, apiKey]);

  const handleRetryError = useCallback(() => {
    if (cadError) {
      append({
        role: 'user',
        content: `The previous code failed with this error:
${cadError}

Please fix it. Return ONLY valid Python.`
      });
    }
  }, [cadError, append]);

  const clearHistory = useCallback(() => {
    setMessages([]);
    setCurrentCode(null);
  }, [setMessages]);

  const isEngineReady = status === 'Ready' || status === 'Idle';
  const currentError = (aiError?.message) || cadError;

  return (
    <div className="flex flex-col h-screen w-full bg-[#0a0a0a] text-white font-sans selection:bg-purple-500/30">
      <header className="h-14 px-6 border-b border-white/10 flex justify-between items-center bg-black/40 backdrop-blur-md fixed w-full top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-lg">✨</span>
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
            VIBECAD <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-300 ml-2">SDK</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          {messages.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-[10px] text-gray-500 hover:text-white transition-colors uppercase tracking-wide"
            >
              Clear History
            </button>
          )}
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs backdrop-blur-sm">
            <div className={`w-2 h-2 rounded-full ${
              currentError 
                ? "bg-red-500 animate-pulse" 
                : "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]"
            }`} />
            <span className="text-gray-400 font-medium tracking-wide uppercase text-[10px]">
              {currentError ? "ERROR" : status.toUpperCase()}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex relative pt-14">
        <div className="flex-1 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)] relative">
          <Viewport mesh={mesh} />
          {!mesh && !isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-4xl opacity-50">🧊</span>
              </div>
              <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">Ready to Vibe</p>
            </div>
          )}
        </div>

        <aside className="w-[400px] border-l border-white/10 bg-[#0f0f0f]/95 backdrop-blur-xl flex flex-col gap-4 p-6 shadow-2xl z-40">
          <div className="flex-1 overflow-y-auto space-y-4 scrollbar-hide">
            
            {/* Model Selector */}
            <ModelSelector 
              selectedModel={selectedModel} 
              onModelChange={setSelectedModel} 
            />

            {/* Prompt Input */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-sm tracking-wide text-gray-300 flex items-center gap-2">
                  <span className="text-blue-400">●</span> PROMPT
                </h2>
              </div>
              <PromptInput 
                onSubmit={handleGenerate} 
                isGenerating={isLoading}
                disabled={!isEngineReady || !apiKey}
              />
            </div>

            {/* Conversation History */}
            <ChatHistory 
              messages={messages as any}
              isGenerating={isLoading}
            />
            
            {/* Refine Input */}
            {currentCode && !isLoading && (
              <div>
                <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                  Refine
                </h3>
                <RefineInput 
                  onRefine={handleRefine}
                  disabled={isLoading || !apiKey}
                  hasCode={!!currentCode}
                />
              </div>
            )}

            {/* Error Display with Retry */}
            {currentError && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-2 text-red-400 mb-2">
                  <span className="text-lg">⚠️</span>
                  <span className="font-semibold text-xs uppercase tracking-wide">
                    Execution Error
                  </span>
                </div>
                <p className="text-xs text-red-300/80 leading-relaxed font-mono mb-3">{currentError}</p>
                {cadError && (
                  <button
                    onClick={handleRetryError}
                    disabled={isLoading}
                    className="w-full py-1.5 px-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded text-xs text-red-200 font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    {isLoading ? 'Fixing...' : '🔄 Auto-Fix with AI'}
                  </button>
                )}
              </div>
            )}

            {/* Generated Code Display */}
            {currentCode && (
              <div className="group relative">
                <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Current Code
                </h3>
                <div className="relative">
                  <pre className="p-4 bg-black/50 border border-white/10 rounded-xl text-[10px] text-blue-200/80 font-mono leading-relaxed overflow-x-auto max-h-[200px] overflow-y-auto shadow-inner scrollbar-hide">
                    {currentCode}
                  </pre>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="px-2 py-1 bg-white/10 rounded text-[9px] text-white">PYTHON</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* API Key Input */}
          <div className="mt-auto pt-4 border-t border-white/5">
            <ApiKeyInput onApiKeyChange={setApiKey} />
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
