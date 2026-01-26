import { describe, it, expect, afterEach } from 'vitest';
import { secureEnvironment } from './security';

describe('secureEnvironment', () => {
  const originalFetch = globalThis.fetch;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const originalXHR = (globalThis as any).XMLHttpRequest;

  afterEach(() => {
    // Restore globals
    globalThis.fetch = originalFetch;
    if (originalXHR) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).XMLHttpRequest = originalXHR;
    }
  });

  it('should block fetch requests', async () => {
    secureEnvironment();

    await expect(fetch('https://example.com')).rejects.toThrow('Network access is disabled for security reasons.');
  });

  it('should block XMLHttpRequest', () => {
    // Ensure XHR exists to test override (jsdom usually has it)
    if (typeof globalThis.XMLHttpRequest === 'undefined') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).XMLHttpRequest = class {
            open() {}
            send() {}
        };
    }

    secureEnvironment();

    const xhr = new XMLHttpRequest();
    // Verify that open throws (implementation defines it throws on open or send)
    // My implementation throws on open.
    // We need to cast because the class might be stripped of types or modified
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => (xhr as any).open('GET', 'https://example.com')).toThrow('Network access is disabled for security reasons.');
  });
});
