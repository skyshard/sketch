/**
 * Security utilities for Web Workers.
 * This module is designed to restrict network access and other capabilities
 * in a worker environment to prevent data exfiltration.
 */

export function enableNetworkSandbox() {
  const errorMsg = 'Network access is disabled for security reasons.';

  // @ts-expect-error - Overriding global fetch for security
  globalThis.fetch = () => Promise.reject(new Error(errorMsg));

  // @ts-expect-error - Overriding global XMLHttpRequest for security
  globalThis.XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // @ts-expect-error - Overriding global WebSocket for security
  globalThis.WebSocket = class {
    constructor() { throw new Error(errorMsg); }
  };

  // @ts-expect-error - Overriding global Worker for security
  globalThis.Worker = class {
    constructor() { throw new Error(errorMsg); }
  };

  // Disable importScripts if it exists (only in Worker scope)
  if (typeof importScripts !== 'undefined') {
    // @ts-expect-error - Overriding global importScripts for security
    globalThis.importScripts = () => { throw new Error(errorMsg); };
  }
}
