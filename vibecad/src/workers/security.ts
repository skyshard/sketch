/**
 * Security utilities for the Worker environment.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Disables network access by overriding global fetch, XMLHttpRequest, and WebSocket.
 * This should be called after necessary dependencies are loaded but before user code is executed.
 */
export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security.";

  // Override fetch
  self.fetch = async () => {
    throw new Error(errorMsg);
  };

  // Override XMLHttpRequest
  (self as any).XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // Override WebSocket
  (self as any).WebSocket = class {
    constructor() { throw new Error(errorMsg); }
  };

  // Override Worker to prevent spawning new workers to bypass sandbox
  (self as any).Worker = class {
      constructor() { throw new Error(errorMsg); }
  }
}
