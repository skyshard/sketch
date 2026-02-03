import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  let originalFetch: any;
  let originalXMLHttpRequest: any;
  let originalWebSocket: any;
  let originalWorker: any;
  let originalSelf: any;

  beforeEach(() => {
    // Save originals
    originalFetch = global.fetch;
    originalXMLHttpRequest = global.XMLHttpRequest;
    originalWebSocket = global.WebSocket;
    // @ts-expect-error - Worker might be undefined in node
    originalWorker = global.Worker;
    // @ts-expect-error - self might be undefined in node
    originalSelf = global.self;

    // Mock self to point to global if not present
    if (!global.self) {
        // @ts-expect-error - mocking self
        global.self = global;
    }
  });

  afterEach(() => {
    // Restore globals
    global.fetch = originalFetch;
    global.XMLHttpRequest = originalXMLHttpRequest;
    global.WebSocket = originalWebSocket;
    // @ts-expect-error - restore Worker
    global.Worker = originalWorker;
    // @ts-expect-error - restore self
    global.self = originalSelf;
  });

  it('should disable fetch', async () => {
    // Mock fetch to ensure it exists before overriding
    global.fetch = vi.fn();

    enableNetworkSandbox();

    await expect(global.fetch('https://example.com')).rejects.toThrow("Network access is disabled for security.");
  });

  it('should disable XMLHttpRequest', () => {
    // Mock XHR
    global.XMLHttpRequest = class {
      open() {}
      send() {}
    } as any;

    enableNetworkSandbox();

    const xhr = new global.XMLHttpRequest();
    expect(() => xhr.open('GET', 'https://example.com')).toThrow("Network access is disabled for security.");
    expect(() => xhr.send()).toThrow("Network access is disabled for security.");
  });

  it('should disable WebSocket', () => {
    global.WebSocket = class {} as any;

    enableNetworkSandbox();

    expect(() => new global.WebSocket('wss://example.com')).toThrow("Network access is disabled for security.");
  });

  it('should disable Worker', () => {
    global.Worker = class {} as any;

    enableNetworkSandbox();

    expect(() => new global.Worker('script.js')).toThrow("Spawning workers is disabled for security.");
  });
});
