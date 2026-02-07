export const createGeminiFetch = (apiKey: string, model: string, onCodeGenerated: (code: string) => void) => {
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    return new Response(JSON.stringify({ text: "Mock response" }));
  };
};
