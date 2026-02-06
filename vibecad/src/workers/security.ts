/**
 * Security Sandbox Utilities
 *
 * Provides mechanisms to restrict the environment of the worker to prevent
 * unauthorized network access or other dangerous operations.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
export function enableNetworkSandbox() {
    const ERROR_MESSAGE = "Security Sandbox: Network access is disabled.";

    // Disable fetch
    // We cast to any because we are overriding read-only/global properties
    // that TypeScript protects against.
    try {
      (self as any).fetch = () => Promise.reject(new Error(ERROR_MESSAGE));
    } catch (e) {
      console.warn("Failed to patch fetch:", e);
    }

    // Disable XMLHttpRequest
    if (typeof XMLHttpRequest !== 'undefined') {
      try {
        (self as any).XMLHttpRequest = function() {
          throw new Error(ERROR_MESSAGE);
        };
      } catch (e) {
        console.warn("Failed to patch XMLHttpRequest:", e);
      }
    }

    // Disable WebSocket
    if (typeof WebSocket !== 'undefined') {
      try {
        (self as any).WebSocket = function() {
          throw new Error(ERROR_MESSAGE);
        };
      } catch (e) {
        console.warn("Failed to patch WebSocket:", e);
      }
    }

    // Disable Worker spawning to prevent escaping sandbox via new workers
    if (typeof Worker !== 'undefined') {
      try {
        (self as any).Worker = function() {
            throw new Error("Security Sandbox: Worker spawning is disabled.");
        }
      } catch (e) {
         console.warn("Failed to patch Worker:", e);
      }
    }

    // Disable importScripts
    if (typeof importScripts !== 'undefined') {
        try {
            (self as any).importScripts = function() {
                throw new Error(ERROR_MESSAGE);
            }
        } catch (e) {
            console.warn("Failed to patch importScripts:", e);
        }
    }

    console.log("🛡️ Network sandbox enabled");
}
