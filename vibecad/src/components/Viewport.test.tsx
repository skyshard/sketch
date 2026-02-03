import { describe, it, expect, vi } from 'vitest';
import { Viewport } from './Viewport';
import React from 'react';

// Mock 3D dependencies to avoid WebGL errors
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock the STLLoader from three examples
vi.mock('three/examples/jsm/loaders/STLLoader.js', () => ({
  STLLoader: class {
    parse() {
      return {
        center: vi.fn(),
        computeVertexNormals: vi.fn(),
      };
    }
  },
}));

describe('Viewport', () => {
  it('is memoized to prevent unnecessary re-renders', () => {
    // Check if the component is wrapped in React.memo
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const isMemo = (Viewport as any).$$typeof === Symbol.for('react.memo');
    expect(isMemo).toBe(true);
  });
});
