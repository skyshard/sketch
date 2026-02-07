/* eslint-disable @typescript-eslint/no-unused-vars */
export function createGeminiFetch(_apiKey: string, _model: string, _onCode: (code: string) => void) {
  // This is a stub implementation to allow the build to pass.
  // The original file was missing from the repository.
  return async (_input: RequestInfo | URL, _init?: RequestInit): Promise<Response> => {
    console.warn("Gemini Adapter fetch called with stub implementation.");
    throw new Error("Gemini Adapter not implemented (restored stub)");
  };
}
