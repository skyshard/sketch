import { useEffect, useState, useCallback, useMemo } from 'react'
import { Viewport } from './components/Viewport';
import { PromptInput } from './components/PromptInput';
import { ApiKeyInput } from './components/ApiKeyInput';
import { ModelSelector } from './components/ModelSelector';
import { ChatHistory } from './components/ChatHistory';
import { RefineInput } from './components/RefineInput';
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCadEngine } from './hooks/useCadEngine';
import { useChat } from '@ai-sdk/react';
import { createGeminiFetch } from './lib/gemini-adapter';
import { Loader2 } from 'lucide-react';

const STORAGE_KEY_API = 'vibecad_api_key';

function App() {
  const { status, error: cadError, mesh, runScript } = useCadEngine();
  
  // Load API key from localStorage on mount
  const [apiKey, setApiKey] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(STORAGE_KEY_API) || '';
    }
    return '';
  });
  
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
  const [currentCode, setCurrentCode] = useState<string | null>(null);
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  // Reset confirmation state after 3 seconds
  useEffect(() => {
    if (isConfirmingClear) {
      const timeout = setTimeout(() => setIsConfirmingClear(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [isConfirmingClear]);

  // Save API key to localStorage when it changes
  const handleApiKeyChange = useCallback((key: string) => {
    setApiKey(key);
    if (typeof window !== 'undefined') {
      if (key) {
        localStorage.setItem(STORAGE_KEY_API, key);
      } else {
        localStorage.removeItem(STORAGE_KEY_API);
      }
    }
  }, []);

  // Callback when code is extracted from the stream
  const handleCodeGenerated = useCallback((code: string) => {
    setCurrentCode(code);
  }, []);

  // Create the custom fetch adapter - ALWAYS return a function to prevent useChat issues
  const customFetch = useMemo(() => {
    if (!apiKey) {
      // Return a no-op fetch that throws a clear error
      return async () => {
        throw new Error('API key not configured');
      };
    }
    return createGeminiFetch(apiKey, selectedModel, handleCodeGenerated);
  }, [apiKey, selectedModel, handleCodeGenerated]);

  const { 
    messages, 
    isLoading, 
    error: aiError,
    append, 
    setMessages
  } = useChat({
    // @ts-expect-error - Custom fetch injection not strictly typed in this version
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
    if (!apiKey) {
      console.warn('Cannot generate: API key not set');
      return;
    }
    if (typeof append === 'function') {
      append({ role: 'user', content: prompt });
    } else {
      console.error('append is not available');
    }
  }, [append, apiKey]);

  const handleRefine = useCallback((feedback: string) => {
    if (!apiKey || typeof append !== 'function') return;
    append({ role: 'user', content: `Please update the code: ${feedback}` });
  }, [append, apiKey]);

  const handleRetryError = useCallback(() => {
    if (cadError && typeof append === 'function') {
      append({
        role: 'user',
        content: `The previous code failed with this error:
${cadError}

Please fix it. Return ONLY valid Python.`
      });
    }
  }, [cadError, append]);

  const clearHistory = useCallback(() => {
    if (!isConfirmingClear) {
      setIsConfirmingClear(true);
      return;
    }

    if (typeof setMessages === 'function') {
      setMessages([]);
    }
    setCurrentCode(null);
    setIsConfirmingClear(false);
  }, [setMessages, isConfirmingClear]);

  const isEngineReady = status === 'Ready' || status === 'Idle';
  const isInitializing = status === 'Initializing...';
  const currentError = (aiError?.message) || cadError;

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      <header className="h-14 px-4 border-b flex justify-between items-center bg-background/50 backdrop-blur z-50">
        <div className="flex items-center gap-2">
           <span className="text-xl">✨</span>
           <span className="font-bold tracking-tight">VIBECAD</span>
        </div>
        <div className="flex items-center gap-4">
          {messages.length > 0 && (
            <button
              onClick={clearHistory}
              aria-label={isConfirmingClear ? "Confirm clear history" : "Clear history"}
              className={`text-xs transition-all duration-200 ${
                isConfirmingClear
                  ? "text-destructive font-bold animate-pulse"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isConfirmingClear ? "Confirm?" : "Clear"}
            </button>
          )}
          <div className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-full">
            <div className={`w-1.5 h-1.5 rounded-full ${
              currentError 
                ? "bg-destructive animate-pulse" 
                : isInitializing
                  ? "bg-yellow-500 animate-pulse"
                  : "bg-green-500"
            }`} />
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {currentError ? "ERROR" : status}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex relative">
        <div className="flex-1 relative bg-gradient-radial from-background to-black">
          <Viewport mesh={mesh} />
          {!mesh && !isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-muted-foreground opacity-20">
              <span className="text-6xl">🧊</span>
            </div>
          )}
        </div>

        <aside className="w-[350px] border-l bg-card flex flex-col gap-4 p-4 shadow-xl z-40 relative">
          {/* Loading Overlay */}
          {isInitializing && (
            <div className="absolute inset-0 bg-card/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Loading CAD Engine...</span>
            </div>
          )}
          
           <ScrollArea className="flex-1 pr-3 -mr-3">
             <div className="space-y-6">
                <ModelSelector 
                  selectedModel={selectedModel} 
                  onModelChange={setSelectedModel} 
                />

                <div className="space-y-2">
                  <h2 className="text-sm font-semibold tracking-wide flex items-center gap-2">
                    PROMPT
                  </h2>
                   <PromptInput 
                    onSubmit={handleGenerate} 
                    isGenerating={isLoading}
                    disabled={!isEngineReady || !apiKey}
                  />
                  {!apiKey && (
                    <p className="text-xs text-muted-foreground">
                      ↓ Enter your API key below to get started
                    </p>
                  )}
                </div>

                <ChatHistory 
                  messages={messages as any}
                  isGenerating={isLoading}
                />

                {currentError && (
                  <div className="p-3 rounded-lg border border-destructive/50 bg-destructive/10 text-destructive text-xs space-y-2">
                    <div className="flex items-center gap-2 font-semibold">
                      <span className="text-lg">⚠️</span>
                      <span>Execution Error</span>
                    </div>
                    <p className="font-mono opacity-90 break-words whitespace-pre-wrap">{currentError}</p>
                    {cadError && (
                      <button
                        onClick={handleRetryError}
                        disabled={isLoading}
                        className="w-full py-1 px-2 bg-destructive/20 hover:bg-destructive/30 rounded text-xs font-medium transition-colors"
                      >
                        {isLoading ? 'Fixing...' : 'Autofix with AI'}
                      </button>
                    )}
                  </div>
                )}

                {currentCode && !isLoading && (
                  <div className="space-y-2">
                     <Separator />
                     <h3 className="text-xs font-semibold text-muted-foreground uppercase">Refine</h3>
                      <RefineInput 
                        onRefine={handleRefine}
                        disabled={isLoading || !apiKey}
                        hasCode={!!currentCode}
                      />
                  </div>
                )}
             </div>
           </ScrollArea>
           
           <div className="mt-auto pt-2">
              <ApiKeyInput 
                onApiKeyChange={handleApiKeyChange} 
                initialValue={apiKey}
              />
           </div>
        </aside>
      </main>
    </div>
  )
}

export default App
