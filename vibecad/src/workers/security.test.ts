import { describe, it, expect, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  // Save original globals
  const originalFetch = globalThis.fetch;
  const originalXMLHttpRequest = globalThis.XMLHttpRequest;
  const originalWebSocket = globalThis.WebSocket;
  const originalWorker = globalThis.Worker;

  afterEach(() => {
    // Restore globals
    // @ts-expect-error - restoring global fetch
    globalThis.fetch = originalFetch;
    // @ts-expect-error - restoring global XHR
    globalThis.XMLHttpRequest = originalXMLHttpRequest;
    // @ts-expect-error - restoring global WebSocket
    globalThis.WebSocket = originalWebSocket;
    // @ts-expect-error - restoring global Worker
    globalThis.Worker = originalWorker;
  });

  it('should disable fetch', async () => {
    enableNetworkSandbox();

    await expect(fetch('https://google.com')).rejects.toThrow('Network access is disabled');
  });

  it('should disable XMLHttpRequest', () => {
    // Ensure XMLHttpRequest is defined before test (JSDOM has it)
    expect(globalThis.XMLHttpRequest).toBeDefined();

    enableNetworkSandbox();

    const xhr = new XMLHttpRequest();
    expect(() => xhr.open('GET', 'https://google.com')).toThrow('Network access is disabled');
    expect(() => xhr.send()).toThrow('Network access is disabled');
  });

  it('should disable WebSocket', () => {
     // JSDOM might not have WebSocket by default depending on version
     // If not, we mock it first to ensure we are testing the override logic
     if (!globalThis.WebSocket) {
        // @ts-expect-error - mocking missing WebSocket
        globalThis.WebSocket = class {};
     }

    enableNetworkSandbox();

    expect(() => new WebSocket('ws://localhost')).toThrow('Network access is disabled');
  });

  it('should disable spawning new Workers', () => {
    // Mock Worker if not present
    if (!globalThis.Worker) {
        // @ts-expect-error - mocking missing Worker
        globalThis.Worker = class {};
    }

    enableNetworkSandbox();

    expect(() => new Worker('script.js')).toThrow('Spawning new workers is disabled');
  });
});
