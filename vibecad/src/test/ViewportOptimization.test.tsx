
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Viewport } from '../components/Viewport';
import { useState } from 'react';
import React from 'react';

// Mock Canvas to track renders and avoid WebGL issues in jsdom
vi.mock('@react-three/fiber', () => ({
  Canvas: vi.fn(({ children }) => <div data-testid="canvas-mock">{children}</div>),
}));

// Mock other 3D components to avoid issues
vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('three-stdlib', () => ({
  STLLoader: class {
    parse() { return { center: vi.fn(), computeVertexNormals: vi.fn() }; }
  }
}));

describe('Viewport Performance', () => {
  it('re-renders when parent updates unrelated state', async () => {
    const { Canvas } = await import('@react-three/fiber');

    // Wrapper component to simulate App updates
    function TestWrapper() {
      const [, setCount] = useState(0);
      return (
        <div>
          <button onClick={() => setCount(c => c + 1)}>Increment</button>
          <Viewport mesh={null} />
        </div>
      );
    }

    render(<TestWrapper />);

    // Initial render
    expect(Canvas).toHaveBeenCalledTimes(1);

    // Trigger update
    const button = screen.getByText('Increment');
    fireEvent.click(button);

    // Should NOT have re-rendered (optimization goal)
    expect(Canvas).toHaveBeenCalledTimes(1);
  });
});
