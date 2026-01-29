import { describe, it, expect, vi, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  const originalFetch = globalThis.fetch;
  // @ts-ignore
  const originalXMLHttpRequest = globalThis.XMLHttpRequest;
  // @ts-ignore
  const originalWebSocket = globalThis.WebSocket;

  afterEach(() => {
    // Restore globals
    globalThis.fetch = originalFetch;
    // @ts-ignore
    globalThis.XMLHttpRequest = originalXMLHttpRequest;
    // @ts-ignore
    globalThis.WebSocket = originalWebSocket;
  });

  it('should override fetch to throw an error', async () => {
    // Setup initial fetch
    globalThis.fetch = vi.fn().mockResolvedValue(new Response('success'));

    // Enable sandbox
    enableNetworkSandbox();

    // Verify fetch throws
    // @ts-ignore
    await expect(globalThis.fetch('https://example.com')).rejects.toThrow('Network access is disabled for security.');
  });

  it('should override XMLHttpRequest to throw an error', () => {
    // Setup initial XHR
    const mockOpen = vi.fn();
    const mockSend = vi.fn();
    // @ts-ignore
    globalThis.XMLHttpRequest = class {
      open = mockOpen;
      send = mockSend;
    };

    // Enable sandbox
    enableNetworkSandbox();

    // Verify XHR throws
    // @ts-ignore
    const xhr = new globalThis.XMLHttpRequest();
    expect(() => xhr.open('GET', 'https://example.com')).toThrow('Network access is disabled for security.');
    expect(() => xhr.send()).toThrow('Network access is disabled for security.');
  });

  it('should override WebSocket to throw an error', () => {
    // Setup initial WebSocket
    // @ts-ignore
    globalThis.WebSocket = class {
        constructor() {}
    } as any;

    // Enable sandbox
    enableNetworkSandbox();

    // Verify WebSocket throws
    // @ts-ignore
    expect(() => new globalThis.WebSocket('ws://example.com')).toThrow('Network access is disabled for security.');
  });
});
