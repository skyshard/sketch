export const createGeminiFetch = (apiKey: string, model: string, onCode: (code: string) => void) => {
  return async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    console.log("Mock Gemini Fetch called with", input, init);
    // Return a dummy stream or response
    return new Response("Mock AI response");
  };
};
