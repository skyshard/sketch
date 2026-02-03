/**
 * Security Sandbox for Web Workers
 *
 * Prevents network access after initialization to mitigate risks from
 * untrusted Python code execution.
 */

export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security.";

  // Overriding global fetch
  self.fetch = async () => { throw new Error(errorMsg); };

  // @ts-expect-error - Overriding global XMLHttpRequest
  self.XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // @ts-expect-error - Overriding global WebSocket
  self.WebSocket = class {
    constructor() { throw new Error(errorMsg); }
  };

  // @ts-expect-error - Overriding global Worker
  self.Worker = class {
    constructor() { throw new Error("Spawning workers is disabled for security."); }
  };
}
