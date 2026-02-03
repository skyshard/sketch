import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput', () => {
  it('renders with accessible labels', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    const input = screen.getByLabelText('Refine model logic');
    expect(input).toBeInTheDocument();

    const button = screen.getByLabelText('Apply refinement');
    expect(button).toBeInTheDocument();
  });

  it('calls onRefine when submitted', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    const input = screen.getByLabelText('Refine model logic');
    const button = screen.getByLabelText('Apply refinement');

    fireEvent.change(input, { target: { value: 'make it red' } });
    fireEvent.click(button);

    expect(onRefine).toHaveBeenCalledWith('make it red');
  });

  it('disables button when input is empty', () => {
    const onRefine = vi.fn();
    render(<RefineInput onRefine={onRefine} />);

    const button = screen.getByLabelText('Apply refinement');
    expect(button).toBeDisabled();
  });
});
