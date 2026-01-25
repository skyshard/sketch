import { useState, useEffect, useRef } from 'react';

interface ApiKeyInputProps {
  onApiKeyChange: (key: string) => void;
}

const STORAGE_KEY = 'vibecad_gemini_api_key';

// Get initial value synchronously
function getStoredApiKey(): string {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEY) || '';
  }
  return '';
}

export function ApiKeyInput({ onApiKeyChange }: ApiKeyInputProps) {
  const [apiKey, setApiKey] = useState(getStoredApiKey);
  const [isVisible, setIsVisible] = useState(false);

  // Notify parent of initial value on mount using ref to avoid deps
  const initialKeyRef = useRef(apiKey);
  useEffect(() => {
    if (initialKeyRef.current) {
      onApiKeyChange(initialKeyRef.current);
    }
  }, [onApiKeyChange]);

  const handleChange = (value: string) => {
    setApiKey(value);
    localStorage.setItem(STORAGE_KEY, value);
    onApiKeyChange(value);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs text-gray-400 uppercase tracking-wide">
        Gemini API Key
      </label>
      <div className="relative">
        <input
          type={isVisible ? 'text' : 'password'}
          value={apiKey}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="AIza..."
          className="w-full px-3 py-2 pr-10 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-sm"
        />
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
        >
          {isVisible ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>
      <p className="text-xs text-gray-500">
        Get your key at{' '}
        <a 
          href="https://aistudio.google.com/apikey" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          AI Studio
        </a>
      </p>
    </div>
  );
}
