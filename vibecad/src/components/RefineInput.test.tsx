import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput', () => {
  it('renders with accessible labels', () => {
    render(<RefineInput onRefine={vi.fn()} />);

    // Check for button with ARIA label
    const button = screen.getByRole('button', { name: /refine model/i });
    expect(button).toBeInTheDocument();

    // Check for input with associated label
    const input = screen.getByLabelText(/refine logic/i);
    expect(input).toBeInTheDocument();
  });
});
