/**
 * Security sandbox for the CAD worker.
 * Prevents unauthorized network access from user-generated scripts.
 */

export function enableNetworkSandbox() {
  const errorMsg = "Security Violation: Network access denied in CAD environment";

  // Override global fetch
  // @ts-ignore
  self.fetch = async () => {
    throw new Error(errorMsg);
  };

  // Override XMLHttpRequest
  // @ts-ignore
  self.XMLHttpRequest = class {
    open() {
      throw new Error(errorMsg);
    }
    send() {
      throw new Error(errorMsg);
    }
    setRequestHeader() {
      throw new Error(errorMsg);
    }
  };

  // Override WebSocket
  // @ts-ignore
  self.WebSocket = class {
    constructor() {
      throw new Error(errorMsg);
    }
  };

  console.log("🛡️ Network sandbox enabled");
}
