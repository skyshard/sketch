import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableNetworkSandbox } from './security';

describe('enableNetworkSandbox', () => {
  const originalFetch = globalThis.fetch;
  // @ts-expect-error - Saving original global
  const originalXMLHttpRequest = globalThis.XMLHttpRequest;
  // @ts-expect-error - Saving original global
  const originalWebSocket = globalThis.WebSocket;
  // @ts-expect-error - Saving original global
  const originalWorker = globalThis.Worker;
  // @ts-expect-error - Saving original global
  const originalImportScripts = globalThis.importScripts;

  afterEach(() => {
    // Restore globals
    globalThis.fetch = originalFetch;
    // @ts-expect-error - Restoring global
    globalThis.XMLHttpRequest = originalXMLHttpRequest;
    // @ts-expect-error - Restoring global
    globalThis.WebSocket = originalWebSocket;
    // @ts-expect-error - Restoring global
    globalThis.Worker = originalWorker;
    // @ts-expect-error - Restoring global
    globalThis.importScripts = originalImportScripts;
  });

  it('should disable fetch', async () => {
    enableNetworkSandbox();
    await expect(fetch('https://example.com')).rejects.toThrow('Network access is disabled');
  });

  it('should disable XMLHttpRequest', () => {
    // Ensure XHR exists or is mockable before enabling sandbox if we want to be strict,
    // but the sandbox just overwrites it.
    enableNetworkSandbox();
    // @ts-expect-error - Testing disabled XHR
    const xhr = new XMLHttpRequest();
    expect(() => xhr.open('GET', 'https://example.com')).toThrow('Network access is disabled');
    expect(() => xhr.send()).toThrow('Network access is disabled');
  });

  it('should disable WebSocket', () => {
    enableNetworkSandbox();
    // @ts-expect-error - Testing disabled WebSocket
    expect(() => new WebSocket('ws://example.com')).toThrow('Network access is disabled');
  });

  it('should disable Worker', () => {
    enableNetworkSandbox();
    // @ts-expect-error - Testing disabled Worker
    expect(() => new Worker('script.js')).toThrow('Network access is disabled');
  });

  it('should disable importScripts if present', () => {
    // Mock importScripts to ensure it exists before we sandbox it
    // @ts-expect-error - Mocking global
    globalThis.importScripts = vi.fn();

    enableNetworkSandbox();

    // @ts-expect-error - Testing disabled importScripts
    expect(() => importScripts('script.js')).toThrow('Network access is disabled');
  });
});
