/**
 * Security Sandbox for Worker Environment
 *
 * This module is responsible for restricting access to sensitive browser APIs
 * within the worker context to prevent data exfiltration or unauthorized network access
 * from untrusted user code (e.g. Python scripts).
 */

/* eslint-disable @typescript-eslint/ban-ts-comment */

export function enableNetworkSandbox() {
  const ERROR_MESSAGE = "Network access is disabled for security.";

  try {
    // Override fetch
    // @ts-ignore
    self.fetch = async () => {
      throw new Error(ERROR_MESSAGE);
    };

    // Override XMLHttpRequest
    // @ts-ignore
    self.XMLHttpRequest = class {
      open() { throw new Error(ERROR_MESSAGE); }
      send() { throw new Error(ERROR_MESSAGE); }
    };

    // Override WebSocket
    // @ts-ignore
    self.WebSocket = class {
      constructor() { throw new Error(ERROR_MESSAGE); }
    };

    console.log("🛡️ Network sandbox enabled");
  } catch (e) {
    console.error("Failed to enable network sandbox:", e);
  }
}
