/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('Security Sandbox', () => {
  let originalFetch: any;
  let originalXHR: any;
  let originalWebSocket: any;
  let originalWorker: any;
  let originalImportScripts: any;

  beforeEach(() => {
    // Save original globals
    // In JSDOM/Node, self refers to global scope
    originalFetch = global.fetch;
    originalXHR = (global as any).XMLHttpRequest;
    originalWebSocket = (global as any).WebSocket;
    originalWorker = (global as any).Worker;
    originalImportScripts = (global as any).importScripts;

    // Mock if missing (for JSDOM environment compatibility)
    if (!global.fetch) global.fetch = vi.fn();

    // Mock classes if missing
    if (!(global as any).XMLHttpRequest) {
      (global as any).XMLHttpRequest = class {
        open() {}
        send() {}
      };
    }

    if (!(global as any).WebSocket) {
      (global as any).WebSocket = class {};
    }

    if (!(global as any).Worker) {
      (global as any).Worker = class {};
    }

    if (!(global as any).importScripts) {
      (global as any).importScripts = vi.fn();
    }
  });

  afterEach(() => {
    // Restore original globals
    global.fetch = originalFetch;
    (global as any).XMLHttpRequest = originalXHR;
    (global as any).WebSocket = originalWebSocket;
    (global as any).Worker = originalWorker;

    if (originalImportScripts) {
      (global as any).importScripts = originalImportScripts;
    } else {
      delete (global as any).importScripts;
    }
  });

  it('should block fetch', async () => {
    enableNetworkSandbox();
    await expect(fetch('https://example.com')).rejects.toThrow("Network access is disabled for security.");
  });

  it('should block XMLHttpRequest usage', () => {
    enableNetworkSandbox();
    const xhr = new (global as any).XMLHttpRequest();
    // Constructor succeeds, but methods fail
    expect(() => xhr.open('GET', 'url')).toThrow("Network access is disabled for security.");
    expect(() => xhr.send()).toThrow("Network access is disabled for security.");
  });

  it('should block WebSocket creation', () => {
    enableNetworkSandbox();
    expect(() => new (global as any).WebSocket('ws://localhost')).toThrow("Network access is disabled for security.");
  });

  it('should block Worker creation', () => {
    enableNetworkSandbox();
    expect(() => new (global as any).Worker('worker.js')).toThrow("Network access is disabled for security.");
  });

  it('should block importScripts', () => {
    enableNetworkSandbox();
    expect(() => (global as any).importScripts('script.js')).toThrow("Network access is disabled for security.");
  });
});
