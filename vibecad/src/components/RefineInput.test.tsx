import { render, screen } from '@testing-library/react';
import { RefineInput } from './RefineInput';
import { describe, it, expect, vi } from 'vitest';

describe('RefineInput', () => {
  it('has accessible names for interactive elements', () => {
    render(<RefineInput onRefine={vi.fn()} />);

    // Check for labeled input
    expect(screen.getByRole('textbox', { name: /refine/i })).toBeInTheDocument();

    // Check for labeled button
    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });

  it('has tooltip via title attribute', () => {
    render(<RefineInput onRefine={vi.fn()} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('title', 'Apply refinement');
  });
});
