import { describe, it, expect, vi } from 'vitest';
import { Viewport } from '../components/Viewport';
import { ChatHistory } from '../components/ChatHistory';
import React from 'react';

// Mock dependencies to avoid runtime errors during import/render
vi.mock('@react-three/fiber', () => ({
  Canvas: () => null
}));
vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: () => null
}));
vi.mock('three/examples/jsm/loaders/STLLoader', () => ({
  STLLoader: class { parse() { return { center: () => {}, computeVertexNormals: () => {} }; } }
}));

describe('Performance Optimization', () => {
  it('Viewport should be memoized', () => {
    // Check if the component is a memoized component
    // React.memo components have a $$typeof property equal to Symbol.for('react.memo')
    expect((Viewport as any).$$typeof).toBe(Symbol.for('react.memo'));
  });

  it('ChatHistory should be memoized', () => {
    // Check if the component is a memoized component
    expect((ChatHistory as any).$$typeof).toBe(Symbol.for('react.memo'));
  });
});
