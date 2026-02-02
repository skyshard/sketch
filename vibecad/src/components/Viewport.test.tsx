import { render, act } from '@testing-library/react';
import { Viewport } from './Viewport';
import { useState, type ReactNode } from 'react';
import { vi, describe, it, expect, afterEach } from 'vitest';

// Mock dependencies
const renderSpy = vi.fn();

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: ReactNode }) => {
    renderSpy();
    return <div data-testid="canvas">{children}</div>;
  },
}));

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => null,
  Stage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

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

describe('Viewport Performance', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should not re-render Canvas when props are unchanged', async () => {
    const Parent = () => {
      const [count, setCount] = useState(0);
      return (
        <div>
          <button onClick={() => setCount(c => c + 1)}>Increment</button>
          <span data-testid="count">{count}</span>
          <Viewport mesh={null} />
        </div>
      );
    };

    const { getByText, getByTestId } = render(<Parent />);

    // Initial render
    expect(renderSpy).toHaveBeenCalledTimes(1);

    // Trigger parent re-render
    const button = getByText('Increment');
    await act(async () => {
        button.click();
    });

    // Check update to ensure parent re-rendered
    expect(getByTestId('count').textContent).toBe('1');

    // If memoized, renderSpy should NOT be called again -> Total 1
    expect(renderSpy).toHaveBeenCalledTimes(1);
  });
});
