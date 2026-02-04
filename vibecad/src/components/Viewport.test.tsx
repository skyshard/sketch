import { describe, it, expect, vi } from 'vitest';
import { Viewport } from './Viewport';
import React from 'react';

// Mock R3F and Drei to avoid WebGL issues
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock STLLoader (new implementation path)
vi.mock('three/examples/jsm/loaders/STLLoader.js', () => ({
  STLLoader: class {
    parse() {
      return {
        center: () => {},
        computeVertexNormals: () => {},
      };
    }
  },
}));

describe('Viewport', () => {
  it('should be memoized', () => {
    // Check if the component is wrapped in React.memo
    // Accessing $$typeof on the component function/object
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const type = (Viewport as any).$$typeof;
    expect(type).toEqual(Symbol.for('react.memo'));
  });
});
