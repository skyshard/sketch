import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Viewport } from './Viewport';
import React from 'react';

// Mock dependencies
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="canvas">{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock both current and future imports for STLLoader to ease refactoring
vi.mock('three-stdlib', () => ({
  STLLoader: class {
    parse() {
      return {
        center: vi.fn(),
        computeVertexNormals: vi.fn(),
      };
    }
  },
}));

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
  it('renders without crashing', () => {
    const { getByTestId } = render(<Viewport mesh={null} />);
    expect(getByTestId('canvas')).toBeInTheDocument();
  });

  it('is memoized', () => {
    // Check if the component is wrapped in React.memo
    // We use a specific check for the symbol
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const isMemo = (Viewport as any).$$typeof === Symbol.for('react.memo');
    expect(isMemo).toBe(true);
  });
});
