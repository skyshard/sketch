// Mock implementation to satisfy build requirements
/* eslint-disable @typescript-eslint/no-explicit-any */
export function createGeminiFetch(apiKey: string, model: string, onCode: (code: string) => void) {
  return async (_url: string, _options: any) => {
    console.log('Gemini fetch mock', apiKey, model, onCode);
    return new Response(JSON.stringify({}));
  };
}
