/**
 * Security Sandbox for Web Workers
 *
 * This module is responsible for locking down the worker environment
 * after initialization to prevent data exfiltration.
 */

export function enableNetworkSandbox() {
  const errorMsg = "Network access is disabled for security reasons.";

  // Override fetch
  // @ts-expect-error - altering global fetch
  globalThis.fetch = async () => {
    throw new Error(errorMsg);
  };

  // Override XMLHttpRequest
  // @ts-expect-error - altering global XHR
  globalThis.XMLHttpRequest = class {
    open() { throw new Error(errorMsg); }
    send() { throw new Error(errorMsg); }
  };

  // Override WebSocket
  if (typeof WebSocket !== 'undefined') {
    // @ts-expect-error - altering global WebSocket
    globalThis.WebSocket = class {
      constructor() { throw new Error(errorMsg); }
    };
  }

  // Prevent spawning new workers
  if (typeof Worker !== 'undefined') {
    // @ts-expect-error - altering global Worker
    globalThis.Worker = class {
      constructor() { throw new Error("Spawning new workers is disabled."); }
    };
  }

  // Note: importScripts is usually available in WorkerGlobalScope.
  // We disable it to prevent loading external scripts.
  try {
     // @ts-expect-error - altering global importScripts
     globalThis.importScripts = () => {
        throw new Error("importScripts is disabled.");
     };
  } catch (e) {
     // importScripts might be read-only or non-configurable in some environments
     console.warn("Could not disable importScripts:", e);
  }
}
