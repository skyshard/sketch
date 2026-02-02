/**
 * Security Sandbox - Enforces restrictions on the Worker environment
 */

export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security reasons.";

  // Block fetch
  self.fetch = async () => {
    throw new Error(errorMsg);
  };

  // Block XMLHttpRequest
  // @ts-expect-error - Overriding global XMLHttpRequest for security sandbox
  self.XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // Block WebSocket
  // @ts-expect-error - Overriding global WebSocket for security sandbox
  self.WebSocket = class {
    constructor() { throw new Error(errorMsg); }
  };

  // Block Worker creation to prevent escaping sandbox
  // @ts-expect-error - Overriding global Worker for security sandbox
  self.Worker = class {
    constructor() { throw new Error(errorMsg); }
  };
}
