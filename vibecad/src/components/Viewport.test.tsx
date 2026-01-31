import { describe, it, expect, vi } from 'vitest';
import { Viewport } from './Viewport';

// Mock dependencies to avoid WebGL context issues in tests
vi.mock('@react-three/fiber', () => ({
  Canvas: () => null,
}));
vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: () => null,
}));
vi.mock('three/examples/jsm/loaders/STLLoader.js', () => ({
  STLLoader: class {},
}));

describe('Viewport', () => {
  it('is memoized', () => {
    expect(Viewport.$$typeof).toEqual(Symbol.for('react.memo'));
  });
});
