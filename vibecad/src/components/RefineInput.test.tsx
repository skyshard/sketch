import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput', () => {
  it('renders with an accessible button', () => {
    const handleRefine = vi.fn();
    render(<RefineInput onRefine={handleRefine} />);

    // This looks for a button with an accessible name containing "refine" (case insensitive)
    // If the button has no aria-label and no text content, this will fail.
    const button = screen.getByRole('button', { name: /refine model/i });
    expect(button).toBeInTheDocument();
  });
});
