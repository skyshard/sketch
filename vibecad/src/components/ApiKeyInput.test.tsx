import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ApiKeyInput } from './ApiKeyInput';

describe('ApiKeyInput', () => {
  it('renders with accessible label', () => {
    render(<ApiKeyInput onApiKeyChange={vi.fn()} />);

    // This query finds the input by its label text, verifying the association (htmlFor + id)
    const input = screen.getByLabelText(/Gemini API Key/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'password');
  });

  it('calls onChange handler', () => {
    const handleChange = vi.fn();
    render(<ApiKeyInput onApiKeyChange={handleChange} />);

    const input = screen.getByLabelText(/Gemini API Key/i);
    fireEvent.change(input, { target: { value: 'new-key' } });

    expect(handleChange).toHaveBeenCalledWith('new-key');
  });

  it('displays saved status correctly', () => {
      render(<ApiKeyInput onApiKeyChange={vi.fn()} initialValue="existing-key" />);
      expect(screen.getByText(/Key saved in browser/i)).toBeInTheDocument();
  });
});
