import { render, fireEvent } from '@testing-library/react';
import { Viewport } from './Viewport';
import { useState } from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';

// Mock Canvas
vi.mock('@react-three/fiber', () => ({
  Canvas: vi.fn(({ children }) => <div data-testid="canvas">{children}</div>),
}));

// Mock STLLoader
vi.mock('three/examples/jsm/loaders/STLLoader.js', () => ({
  STLLoader: class {
    parse() { return { center: vi.fn(), computeVertexNormals: vi.fn() }; }
  }
}));

// Mock Drei
vi.mock('@react-three/drei', () => ({
  Stage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  OrbitControls: () => null,
}));

function TestWrapper({ mesh }: { mesh: string | null }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Rerender</button>
      <Viewport mesh={mesh} />
      <span data-testid="count">{count}</span>
    </div>
  );
}

describe('Viewport Performance', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('re-renders when parent updates if not memoized', async () => {
    // Import the mocked module to spy on it
    const { Canvas } = await import('@react-three/fiber');

    const { getByText } = render(<TestWrapper mesh={null} />);

    // Initial render
    expect(Canvas).toHaveBeenCalledTimes(1);

    // Force re-render of parent
    fireEvent.click(getByText('Rerender'));

    // Expect NO re-render (Optimized: It should remain at 1)
    expect(Canvas).toHaveBeenCalledTimes(1);
  });
});
