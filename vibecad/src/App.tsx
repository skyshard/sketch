import { useEffect, useState, useCallback } from 'react'
import './App.css'
import { Viewport } from './components/Viewport';
import { PromptInput } from './components/PromptInput';
import { ApiKeyInput } from './components/ApiKeyInput';
import { useCadEngine } from './hooks/useCadEngine';
import { useVibeService } from './hooks/useVibeService';

function App() {
  const { status, error: cadError, mesh, runScript } = useCadEngine();
  const { code, isGenerating, error: aiError, generate } = useVibeService();
  const [apiKey, setApiKey] = useState('');

  // When AI generates code, send it to the CAD engine
  useEffect(() => {
    if (code && (status === 'Ready' || status === 'Idle')) {
      runScript(code);
    }
  }, [code, status, runScript]);

  const handleGenerate = useCallback((prompt: string) => {
    generate(prompt, apiKey);
  }, [generate, apiKey]);

  const isEngineReady = status === 'Ready' || status === 'Idle';
  const currentError = aiError || cadError;

  return (
    <div className="flex flex-col h-screen w-full bg-gray-900 text-white">
      <header className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          ✨ VIBECAD
        </h1>
        <div className="text-sm text-gray-400">
          Engine: <span className={currentError ? "text-red-500" : "text-green-400"}>
            {currentError ? "Error" : status}
          </span>
        </div>
      </header>
      <main className="flex-1 flex relative overflow-hidden">
        <div className="flex-1 bg-black overflow-hidden relative">
          <Viewport mesh={mesh} />
          {!mesh && !isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-gray-600 text-lg">Enter a prompt to generate a 3D model</p>
            </div>
          )}
        </div>
        <aside className="w-96 border-l border-gray-700 p-4 bg-gray-800 flex flex-col gap-6 overflow-y-auto">
          <div>
            <h2 className="font-semibold mb-3 text-lg">🎨 Design</h2>
            <PromptInput 
              onSubmit={handleGenerate} 
              isGenerating={isGenerating}
              disabled={!isEngineReady || !apiKey}
            />
          </div>
          
          {currentError && (
            <div className="p-3 bg-red-900/30 border border-red-700 rounded-lg">
              <p className="text-sm text-red-400">{currentError}</p>
            </div>
          )}

          {code && (
            <div>
              <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-2">Generated Code</h3>
              <pre className="p-3 bg-gray-900 rounded-lg text-xs text-gray-300 overflow-x-auto max-h-48 overflow-y-auto">
                {code}
              </pre>
            </div>
          )}

          <div className="mt-auto pt-4 border-t border-gray-700">
            <ApiKeyInput onApiKeyChange={setApiKey} />
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App

