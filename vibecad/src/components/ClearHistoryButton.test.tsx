import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ClearHistoryButton } from './ClearHistoryButton';

describe('ClearHistoryButton', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders nothing when no history', () => {
    const { container } = render(
      <ClearHistoryButton onClear={() => {}} hasHistory={false} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('renders initial state correctly when history exists', () => {
    render(<ClearHistoryButton onClear={() => {}} hasHistory={true} />);

    expect(screen.getByText('Clear')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Clear history');
  });

  it('enters confirmation state on first click', () => {
    render(<ClearHistoryButton onClear={() => {}} hasHistory={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByText('Confirm?')).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-label', 'Confirm clear history');
  });

  it('calls onClear on second click', () => {
    const onClearMock = vi.fn();
    render(<ClearHistoryButton onClear={onClearMock} hasHistory={true} />);

    const button = screen.getByRole('button');

    // First click -> Confirming
    fireEvent.click(button);
    expect(onClearMock).not.toHaveBeenCalled();

    // Second click -> Action
    fireEvent.click(button);
    expect(onClearMock).toHaveBeenCalledTimes(1);

    // Should reset to idle after action
    expect(screen.getByText('Clear')).toBeInTheDocument();
  });

  it('resets to idle after timeout', () => {
    render(<ClearHistoryButton onClear={() => {}} hasHistory={true} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2001);
    });

    expect(screen.getByText('Clear')).toBeInTheDocument();
  });
});
