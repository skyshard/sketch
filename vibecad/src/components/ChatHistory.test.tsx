import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ChatHistory } from './ChatHistory';

describe('ChatHistory', () => {
  it('renders nothing when empty and not generating', () => {
    const { container } = render(<ChatHistory messages={[]} isGenerating={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders messages correctly', () => {
    const messages = [
      { id: '1', role: 'user', content: 'Hello AI' },
      { id: '2', role: 'assistant', content: 'Hello User' }
    ];

    render(<ChatHistory messages={messages} isGenerating={false} />);
    
    expect(screen.getByText('Hello AI')).toBeInTheDocument();
    expect(screen.getByText('Hello User')).toBeInTheDocument();
  });

  it('renders loading state', () => {
    render(<ChatHistory messages={[]} isGenerating={true} />);
    expect(screen.getByText('Thinking...')).toBeInTheDocument();
  });

  it('identifies code blocks in assistant messages', () => {
    const messages = [
      { id: '1', role: 'assistant', content: 'Here is code:\nfrom build123d import *' }
    ];

    render(<ChatHistory messages={messages} isGenerating={false} />);
    
    expect(screen.getByText('Generated code logic...')).toBeInTheDocument();
  });

  it('is memoized', () => {
    expect(ChatHistory.$$typeof).toEqual(Symbol.for('react.memo'));
  });
});
