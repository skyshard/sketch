/**
 * Security utilities for the CAD worker.
 */

export function secureEnvironment() {
  // Disable network access
  const networkError = "Network access is disabled for security reasons.";

  // Override fetch
  globalThis.fetch = async () => {
    throw new Error(networkError);
  };

  // Override XMLHttpRequest
  if (typeof XMLHttpRequest !== 'undefined') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (globalThis as any).XMLHttpRequest = class {
      open() { throw new Error(networkError); }
      send() { throw new Error(networkError); }
    };
  }
}
