import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ApiKeyInput } from './ApiKeyInput';

describe('ApiKeyInput', () => {
  it('renders with accessible label', () => {
    render(<ApiKeyInput onApiKeyChange={() => {}} />);

    // Check if the label is associated with the input
    const label = screen.getByText('Gemini API Key');
    const input = screen.getByLabelText('Gemini API Key');

    expect(label).toBeInTheDocument();
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'password');
  });

  it('toggles visibility when eye button is clicked', () => {
    render(<ApiKeyInput onApiKeyChange={() => {}} initialValue="secret-key" />);

    const input = screen.getByDisplayValue('secret-key');
    const toggleButton = screen.getByRole('button', { name: /Show API key/i });

    // Initial state
    expect(input).toHaveAttribute('type', 'password');
    expect(toggleButton).toBeInTheDocument();

    // Click to show
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: /Hide API key/i })).toBeInTheDocument();

    // Click to hide
    fireEvent.click(screen.getByRole('button', { name: /Hide API key/i }));
    expect(input).toHaveAttribute('type', 'password');
  });

  it('calls onChange handler', () => {
    const handleChange = vi.fn();
    render(<ApiKeyInput onApiKeyChange={handleChange} />);

    const input = screen.getByLabelText('Gemini API Key');
    fireEvent.change(input, { target: { value: 'new-key' } });

    expect(handleChange).toHaveBeenCalledWith('new-key');
  });
});
