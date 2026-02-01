import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  let originalFetch: any;
  let originalXMLHttpRequest: any;
  let originalWorker: any;
  let originalWebSocket: any;
  /* eslint-enable @typescript-eslint/no-explicit-any */

  beforeEach(() => {
    // Save original globals
    originalFetch = globalThis.fetch;
    originalXMLHttpRequest = globalThis.XMLHttpRequest;
    originalWorker = globalThis.Worker;
    originalWebSocket = globalThis.WebSocket;
  });

  afterEach(() => {
    // Restore original globals
    globalThis.fetch = originalFetch;
    globalThis.XMLHttpRequest = originalXMLHttpRequest;
    globalThis.Worker = originalWorker;
    globalThis.WebSocket = originalWebSocket;
  });

  it('should disable fetch', async () => {
    enableNetworkSandbox();
    await expect(globalThis.fetch('https://google.com')).rejects.toThrow('Network access is disabled for security.');
  });

  it('should disable XMLHttpRequest', () => {
    enableNetworkSandbox();
    expect(() => new XMLHttpRequest()).toThrow('Network access is disabled for security.');
  });

  it('should disable Worker', () => {
    enableNetworkSandbox();
    expect(() => new Worker('script.js')).toThrow('Network access is disabled for security.');
  });

   it('should disable WebSocket if present', () => {
    // Mock WebSocket if not present in test environment (jsdom might not have it or have it)
    if (!globalThis.WebSocket) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        globalThis.WebSocket = class {} as any;
    }
    enableNetworkSandbox();
    expect(() => new WebSocket('ws://localhost')).toThrow('Network access is disabled for security.');
  });
});
