import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput', () => {
  it('renders with accessibility attributes', () => {
    render(<RefineInput onRefine={vi.fn()} />);

    // This checks for the accessibility improvements we plan to add
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-label', 'Refine prompt');

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Refine model');
    expect(button).toHaveAttribute('title', 'Refine model');
  });

  it('calls onRefine when submitted', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    const input = screen.getByPlaceholderText(/Refine logic/i);
    fireEvent.change(input, { target: { value: 'make it bigger' } });

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(onRefine).toHaveBeenCalledWith('make it bigger');
  });
});
