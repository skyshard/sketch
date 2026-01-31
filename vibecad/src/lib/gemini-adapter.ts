/* eslint-disable @typescript-eslint/no-unused-vars */
export function createGeminiFetch(_apiKey: string, _model: string, _onCode: (code: string) => void) {
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    // Mock implementation
    return fetch(input, init);
  };
}
