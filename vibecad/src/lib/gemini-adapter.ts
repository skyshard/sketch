/* eslint-disable @typescript-eslint/no-explicit-any */
// Mock implementation of gemini-adapter to satisfy build requirements
// and provide a placeholder for actual implementation.

export function createGeminiFetch(_apiKey: string, _model: string, _onCodeGenerated: (code: string) => void) {
  return async (_input: RequestInfo | URL, init?: RequestInit) => {
    console.warn("Using mock gemini-adapter fetch. Actual implementation missing.");

    // Simulate a successful response that the useChat hook expects
    // This is a minimal mock to prevent the app from crashing immediately
    // In a real scenario, this would call the Gemini API.

    // If the request is for the chat API
    if (init && init.method === 'POST') {
       // Parse the body to simulate some interaction if needed,
       // but for now just return a stream that says "Mock response"

       const stream = new ReadableStream({
         start(controller) {
           const text = "I am a mock AI response. The actual gemini-adapter.ts was missing.";
           controller.enqueue(new TextEncoder().encode(text));
           controller.close();

           // Also trigger the code generation callback if the prompt looked like it wanted code
           // This is just a test/stub behavior
           // onCodeGenerated("print('Hello from Mock')");
         }
       });

       return new Response(stream, {
         headers: { 'Content-Type': 'text/plain' }
       });
    }

    return new Response("Mock response", { status: 200 });
  }
}
