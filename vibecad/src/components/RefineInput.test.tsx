import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput', () => {
  it('renders with accessible names', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    // Check for input by label (which we will add via aria-label)
    const input = screen.getByLabelText('Refine logic');
    expect(input).toBeInTheDocument();

    // Check for button by accessible name (which we will add via aria-label)
    const button = screen.getByRole('button', { name: 'Refine model' });
    expect(button).toBeInTheDocument();
  });

  it('renders tooltip title on button', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    const button = screen.getByRole('button', { name: 'Refine model' });
    expect(button).toHaveAttribute('title', 'Refine model');
  });
});
