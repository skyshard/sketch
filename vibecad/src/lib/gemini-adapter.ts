export function createGeminiFetch(apiKey: string, model: string, onCodeGenerated: (code: string) => void) {
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    console.log("Mock fetch called");
    // Simulate code generation
    setTimeout(() => {
        onCodeGenerated("import cad_query as cq; show_object(cq.Workplane('XY').box(1,1,1))");
    }, 100);

    return new Response("Generated some code for you.");
  };
}
