import { render, screen, fireEvent } from '@testing-library/react';
import { RefineInput } from './RefineInput';
import { describe, it, expect, vi } from 'vitest';

describe('RefineInput', () => {
  it('renders with accessibility attributes', () => {
    render(<RefineInput onRefine={() => {}} />);

    // Should have a label associated with the input
    // The placeholder currently says "Refine logic..." so I'll match that in the label text I plan to add
    expect(screen.getByLabelText(/refine logic/i)).toBeInTheDocument();

    // Button should have an accessible name
    expect(screen.getByRole('button', { name: /refine model/i })).toBeInTheDocument();
  });

  it('calls onRefine when submitted', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    // While developing, we might need to target by placeholder if label doesn't exist yet
    // But since this test file is expecting the final state, I'll assume label exists.
    // If I want to verify failure first, I should run this and expect failure.

    // For now I'll use placeholder to find input to make sure this part of test is robust
    // regardless of label implementation details, but usually getByLabelText is better for a11y.
    const input = screen.getByPlaceholderText(/refine logic/i);
    fireEvent.change(input, { target: { value: 'make it bigger' } });

    // I'll assume the button is findable
    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(onRefine).toHaveBeenCalledWith('make it bigger');
  });
});
