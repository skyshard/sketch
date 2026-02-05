
/**
 * Security Sandbox for Workers
 *
 * This module provides functions to lock down the worker environment
 * to prevent unauthorized network access or capability abuse.
 */

export function enableNetworkSandbox() {
  // Cast self to any to bypass read-only type checks
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const scope = self as any;

  const securityError = (feature: string) => {
    return () => {
      throw new Error(`Security Violation: ${feature} is disabled in this environment.`);
    };
  };

  // Block Network Access
  try {
    scope.fetch = securityError('fetch');
  } catch (e) {
    console.error('Failed to sandbox fetch:', e);
  }

  try {
    scope.XMLHttpRequest = function() {
      throw new Error('Security Violation: XMLHttpRequest is disabled.');
    };
  } catch (e) {
    console.error('Failed to sandbox XMLHttpRequest:', e);
  }

  try {
    scope.WebSocket = function() {
      throw new Error('Security Violation: WebSocket is disabled.');
    };
  } catch (e) {
    console.error('Failed to sandbox WebSocket:', e);
  }

  // Block Worker Spawning (prevent escaping sandbox)
  try {
    scope.Worker = function() {
      throw new Error('Security Violation: Spawning Workers is disabled.');
    };
  } catch (e) {
    console.error('Failed to sandbox Worker:', e);
  }

  console.log("🛡️ Sentinel: Network Sandbox Enabled");
}
