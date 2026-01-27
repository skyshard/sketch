import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ApiKeyInput } from './ApiKeyInput';

describe('ApiKeyInput', () => {
  const mockOnChange = vi.fn();

  it('renders with accessible label', () => {
    render(<ApiKeyInput onApiKeyChange={mockOnChange} />);
    const input = screen.getByLabelText(/gemini api key/i);
    expect(input).toBeInTheDocument();
  });

  it('toggles password visibility', () => {
    render(<ApiKeyInput onApiKeyChange={mockOnChange} initialValue="secret" />);

    const input = screen.getByLabelText(/gemini api key/i);

    // Initially password
    expect(input).toHaveAttribute('type', 'password');

    // Toggle button should be there
    const showBtn = screen.getByRole('button', { name: /show api key/i });
    expect(showBtn).toBeInTheDocument();

    // Click to show
    fireEvent.click(showBtn);
    expect(input).toHaveAttribute('type', 'text');

    // Button label changes
    const hideBtn = screen.getByRole('button', { name: /hide api key/i });
    expect(hideBtn).toBeInTheDocument();

    // Click to hide
    fireEvent.click(hideBtn);
    expect(input).toHaveAttribute('type', 'password');
  });

  it('calls onChange handler', () => {
    render(<ApiKeyInput onApiKeyChange={mockOnChange} />);
    const input = screen.getByLabelText(/gemini api key/i);

    fireEvent.change(input, { target: { value: 'new-key' } });
    expect(mockOnChange).toHaveBeenCalledWith('new-key');
  });
});
