import { useChat } from '@ai-sdk/react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { useState, useCallback, useRef, useEffect } from 'react';

// Define local Message type to avoid import issues with 'ai' or '@ai-sdk/react'
export interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'data' | string;
  content: string;
  createdAt?: Date;
}

// System prompt that teaches Gemini how to write build123d code
const SYSTEM_PROMPT = `You are a CAD code generator for build123d.
RULES:
1. Use "Algebra Mode" (part = Box(...) + Cylinder(...)).
2. Import everything: from build123d import *
3. Assign final shape to \`part\`.
4. Use millimeters.
5. NO markdown/explanations.

API NOTES:
- Box(length, width, height) - POSITIONAL args only
- Cylinder(radius, height)
- Torus(major, minor)
- Use .move(Pos(x,y,z)) or Pos()*shape
`;

interface UseVibeChatSDKProps {
  apiKey: string;
  modelName: string;
  onCodeGenerated: (code: string) => void;
  autoRetry?: boolean;
}

export function useVibeChatSDK({ apiKey, modelName, onCodeGenerated }: UseVibeChatSDKProps) {
  const [currentCode, setCurrentCode] = useState<string | null>(null);
  const clientRef = useRef<GoogleGenerativeAI | null>(null);

  useEffect(() => {
    if (apiKey) clientRef.current = new GoogleGenerativeAI(apiKey);
  }, [apiKey]);

  // Custom fetch to hijack useChat
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const customFetch = useCallback(async (_: string, options: any) => {
    if (!clientRef.current) throw new Error('API Key not set');

    const body = JSON.parse(options.body);
    const messages = body.messages as Message[];
    const lastMessage = messages[messages.length - 1];

    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const model = clientRef.current.getGenerativeModel({ model: modelName });
    
    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        { role: 'model', parts: [{ text: "Understood." }] },
        // @ts-ignore - mismatch in role types but compatible structure for now
        ...history
      ]
    });

    const result = await chat.sendMessageStream(lastMessage.content);
    
    // Convert Gemini stream to ReadableStream
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        let fullText = '';
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            fullText += text;
            controller.enqueue(encoder.encode(text));
          }
          
          const code = fullText.replace(/```python\n?/g, '').replace(/```\n?/g, '').trim();
          if (code) {
             setTimeout(() => {
                setCurrentCode(code);
                onCodeGenerated(code);
             }, 0);
          }
          controller.close();
        } catch (err) { controller.error(err); }
      }
    });

    return new Response(stream, { headers: { 'Content-Type': 'text/plain' } });
  }, [apiKey, modelName, onCodeGenerated]);

  // @ts-expect-error - ignoring strict type check for custom fetch override
  const { messages, input, handleInputChange, handleSubmit, isLoading, append, setMessages, error, reload } = useChat({
    // @ts-expect-error - ignoring strict type check for custom fetch override
    fetch: customFetch,
    onError: (err) => {
      console.error("Chat error:", err);
    }
  });

  const reportCadError = useCallback((errorMsg: string) => {
    append({
      role: 'user',
      content: `The previous code failed with this error:
${errorMsg}

Please fix it. Return ONLY valid Python.`
    });
  }, [append]);

  const clearHistory = useCallback(() => {
    setMessages([]);
    setCurrentCode(null);
  }, [setMessages]);

  return {
    messages: messages as unknown as Message[],
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    currentCode,
    reportCadError,
    reload,
    clearHistory,
    setMessages,
    append
  };
}
