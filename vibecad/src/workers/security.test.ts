import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  // Store original globals
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const originalFetch = global.fetch;
  const originalXMLHttpRequest = (global as any).XMLHttpRequest;
  const originalWebSocket = (global as any).WebSocket;
  const originalWorker = (global as any).Worker;
  const originalImportScripts = (global as any).importScripts;

  afterEach(() => {
    // Restore globals to avoid messing up other tests
    global.fetch = originalFetch;
    (global as any).XMLHttpRequest = originalXMLHttpRequest;
    (global as any).WebSocket = originalWebSocket;
    (global as any).Worker = originalWorker;
    (global as any).importScripts = originalImportScripts;
  });

  it('should disable fetch', async () => {
    // Ensure fetch exists before we start
    if (!global.fetch) {
        global.fetch = vi.fn();
    }

    enableNetworkSandbox();

    // Verify fetch throws or rejects
    // The implementation returns a rejected promise
    try {
        await fetch('https://example.com');
        // If we get here, it didn't fail
        expect.fail('fetch should have failed');
    } catch (error: any) {
        expect(error.message).toContain('Security Sandbox: Network access is disabled');
    }
  });

  it('should disable XMLHttpRequest', () => {
      // Ensure it exists
      if (typeof XMLHttpRequest === 'undefined') {
          (global as any).XMLHttpRequest = class MockXHR {};
      }

      enableNetworkSandbox();

      // The implementation overrides the constructor
      expect(() => {
          new (global as any).XMLHttpRequest();
      }).toThrow('Security Sandbox: Network access is disabled');
  });

  it('should disable Worker', () => {
    // Ensure it exists
    if (typeof Worker === 'undefined') {
        (global as any).Worker = class MockWorker {};
    }

    enableNetworkSandbox();

    expect(() => {
        new (global as any).Worker('script.js');
    }).toThrow('Security Sandbox: Worker spawning is disabled');
  });

  it('should disable importScripts', () => {
      // Ensure it exists
      if (typeof importScripts === 'undefined') {
          (global as any).importScripts = vi.fn();
      }

      enableNetworkSandbox();

      expect(() => {
          (global as any).importScripts('script.js');
      }).toThrow('Security Sandbox: Network access is disabled');
  });
});
