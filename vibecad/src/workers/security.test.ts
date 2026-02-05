import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  let originalFetch: any;
  let originalXMLHttpRequest: any;
  let originalWebSocket: any;
  let originalWorker: any;

  beforeEach(() => {
    // Save original values
    originalFetch = global.fetch;
    originalXMLHttpRequest = (global as any).XMLHttpRequest;
    originalWebSocket = (global as any).WebSocket;
    originalWorker = (global as any).Worker;

    // Mock self to be global for the test
    (global as any).self = global;
  });

  afterEach(() => {
    // Restore original values
    global.fetch = originalFetch;
    (global as any).XMLHttpRequest = originalXMLHttpRequest;
    (global as any).WebSocket = originalWebSocket;
    (global as any).Worker = originalWorker;
    delete (global as any).self;
  });

  it('should disable fetch', () => {
    // Setup a dummy fetch
    global.fetch = vi.fn();

    enableNetworkSandbox();

    expect(() => global.fetch('https://google.com')).toThrow(/Security Violation: fetch is disabled/);
  });

  it('should disable XMLHttpRequest', () => {
    // Setup a dummy XHR
    (global as any).XMLHttpRequest = class MockXHR {};

    enableNetworkSandbox();

    expect(() => new (global as any).XMLHttpRequest()).toThrow(/Security Violation: XMLHttpRequest is disabled/);
  });

  it('should disable WebSocket', () => {
    (global as any).WebSocket = class MockWS {};

    enableNetworkSandbox();

    expect(() => new (global as any).WebSocket('ws://localhost')).toThrow(/Security Violation: WebSocket is disabled/);
  });

  it('should disable Worker spawning', () => {
    (global as any).Worker = class MockWorker {};

    enableNetworkSandbox();

    expect(() => new (global as any).Worker('script.js')).toThrow(/Security Violation: Spawning Workers is disabled/);
  });
});
