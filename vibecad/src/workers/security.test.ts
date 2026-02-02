/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  let originalFetch: any;
  let originalXMLHttpRequest: any;
  let originalWebSocket: any;
  let originalWorker: any;

  beforeEach(() => {
    // Save original globals
    // Use 'globalThis' or 'window' or 'self' depending on env, but in jsdom they are linked.
    // Casting to any to allow access to potentially missing properties
    originalFetch = globalThis.fetch;
    originalXMLHttpRequest = (globalThis as any).XMLHttpRequest;
    originalWebSocket = (globalThis as any).WebSocket;
    originalWorker = (globalThis as any).Worker;

    // Reset mocks
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Restore globals
    globalThis.fetch = originalFetch;
    (globalThis as any).XMLHttpRequest = originalXMLHttpRequest;
    (globalThis as any).WebSocket = originalWebSocket;
    (globalThis as any).Worker = originalWorker;
  });

  it('should block fetch', async () => {
    enableNetworkSandbox();

    // globalThis.fetch should now be the blocked version
    await expect(globalThis.fetch('https://example.com')).rejects.toThrow('Network access is disabled for security reasons.');
  });

  it('should block XMLHttpRequest', () => {
    enableNetworkSandbox();

    // We need to instantiate it to test methods
    // If XMLHttpRequest was undefined before, enableNetworkSandbox defines it.
    // If it was defined, it overwrites it.

    const XHR = (globalThis as any).XMLHttpRequest;
    const xhr = new XHR();

    expect(() => xhr.open('GET', 'https://example.com')).toThrow('Network access is disabled for security reasons.');
    expect(() => xhr.send()).toThrow('Network access is disabled for security reasons.');
  });

  it('should block WebSocket', () => {
    enableNetworkSandbox();

    const WS = (globalThis as any).WebSocket;
    expect(() => new WS('ws://example.com')).toThrow('Network access is disabled for security reasons.');
  });

  it('should block Worker creation', () => {
    enableNetworkSandbox();

    const W = (globalThis as any).Worker;
    expect(() => new W('worker.js')).toThrow('Network access is disabled for security reasons.');
  });
});
