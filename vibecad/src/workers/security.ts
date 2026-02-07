/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Security Sandbox for CAD Worker
 *
 * Prevents unauthorized network access from user scripts running in Pyodide.
 */
export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security.";

  // Block fetch
  (self as any).fetch = () => Promise.reject(new Error(errorMsg));

  // Block XMLHttpRequest
  (self as any).XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // Block WebSocket
  (self as any).WebSocket = class {
    constructor() { throw new Error(errorMsg); }
  };

  // Block Worker (prevent spawning new workers)
  (self as any).Worker = class {
    constructor() { throw new Error(errorMsg); }
  };

  // Block importScripts
  (self as any).importScripts = () => { throw new Error(errorMsg); };
}
