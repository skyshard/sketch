
import { render } from '@testing-library/react';
import { Viewport } from './Viewport';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';

// Mock R3F components
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="canvas">{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: React.ReactNode }) => <div data-testid="stage">{children}</div>,
}));

// Mock three-stdlib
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

describe('Viewport', () => {
  it('renders without crashing', () => {
    const { getByTestId } = render(<Viewport mesh={null} />);
    expect(getByTestId('canvas')).toBeInTheDocument();
  });

  it('renders model when mesh is provided', () => {
      const { getByTestId } = render(<Viewport mesh="dummy data" />);
      expect(getByTestId('stage')).toBeInTheDocument();
  });

  it('is a memoized component', () => {
      // Check if the component has the React.memo symbol (or is an object with $$typeof)
      // In React 18/19, memo components are objects
      expect(Viewport).toHaveProperty('$$typeof', Symbol.for('react.memo'));
  });
});
