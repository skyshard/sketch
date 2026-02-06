import { render, screen } from '@testing-library/react';
import { RefineInput } from './RefineInput';
import { describe, it, expect, vi } from 'vitest';

describe('RefineInput', () => {
  it('has accessible names for interactive elements', () => {
    render(<RefineInput onRefine={vi.fn()} />);

    // These queries look for accessible names (aria-label, aria-labelledby, label element, etc.)
    expect(screen.getByRole('textbox', { name: /refine/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });
});
