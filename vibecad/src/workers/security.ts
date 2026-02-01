/**
 * Security utilities for the Worker environment.
 */

export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security.";

  // @ts-expect-error - Overriding fetch for security sandbox
  globalThis.fetch = () => Promise.reject(new Error(errorMsg));

  // @ts-expect-error - Overriding XMLHttpRequest for security sandbox
  globalThis.XMLHttpRequest = class {
    constructor() {
      throw new Error(errorMsg);
    }
  };

  // @ts-expect-error - Overriding Worker for security sandbox
  globalThis.Worker = class {
    constructor() {
      throw new Error(errorMsg);
    }
  };

  // Also try to block WebSocket if available
  if (typeof WebSocket !== 'undefined') {
    // @ts-expect-error - Overriding WebSocket for security sandbox
    globalThis.WebSocket = class {
        constructor() {
            throw new Error(errorMsg);
        }
    }
  }
}
