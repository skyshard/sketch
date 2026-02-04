import { describe, it, expect, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  // Save original globals
  const originalFetch = globalThis.fetch;
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const originalXHR = (globalThis as any).XMLHttpRequest;
  const originalWebSocket = (globalThis as any).WebSocket;
  const originalWorker = (globalThis as any).Worker;
  /* eslint-enable @typescript-eslint/no-explicit-any */

  afterEach(() => {
    // Restore globals
    globalThis.fetch = originalFetch;
    /* eslint-disable @typescript-eslint/no-explicit-any */
    (globalThis as any).XMLHttpRequest = originalXHR;
    (globalThis as any).WebSocket = originalWebSocket;
    (globalThis as any).Worker = originalWorker;
    /* eslint-enable @typescript-eslint/no-explicit-any */
  });

  it('should disable fetch', async () => {
    enableNetworkSandbox();
    await expect(self.fetch('https://example.com')).rejects.toThrow('Network access is disabled for security.');
  });

  it('should disable XMLHttpRequest', () => {
    enableNetworkSandbox();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const XHR = (self as any).XMLHttpRequest;
    const xhr = new XHR();
    expect(() => xhr.open('GET', 'https://example.com')).toThrow('Network access is disabled for security.');
    expect(() => xhr.send()).toThrow('Network access is disabled for security.');
  });

  it('should disable WebSocket', () => {
    enableNetworkSandbox();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const WS = (self as any).WebSocket;
    expect(() => new WS('wss://example.com')).toThrow('Network access is disabled for security.');
  });

  it('should disable Worker', () => {
      enableNetworkSandbox();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const W = (self as any).Worker;
      expect(() => new W('worker.js')).toThrow('Network access is disabled for security.');
  });
});
