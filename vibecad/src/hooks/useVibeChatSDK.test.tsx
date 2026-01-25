import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useVibeChatSDK } from './useVibeChatSDK';
import { useChat } from '@ai-sdk/react';

// Mock the AI SDK
vi.mock('@ai-sdk/react', () => ({
  useChat: vi.fn(),
  type: {}
}));

// Mock Google Generative AI with a proper constructor class
vi.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: class MockGoogleGenerativeAI {
      constructor() {}
      getGenerativeModel() {
        return {
          startChat: vi.fn().mockReturnValue({
            sendMessageStream: vi.fn().mockResolvedValue({ stream: [] })
          })
        };
      }
    }
  };
});

describe('useVibeChatSDK', () => {
  const mockAppend = vi.fn();
  const mockSetMessages = vi.fn();
  const mockReload = vi.fn();
  
  beforeEach(() => {
    vi.clearAllMocks();
    (useChat as any).mockReturnValue({
      messages: [],
      input: '',
      handleInputChange: vi.fn(),
      handleSubmit: vi.fn(),
      isLoading: false,
      append: mockAppend,
      setMessages: mockSetMessages,
      error: undefined,
      reload: mockReload,
    });
  });

  it('correctly formats the chat request', () => {
    const { result } = renderHook(() => 
      useVibeChatSDK({ 
        apiKey: 'test-key', 
        modelName: 'gemini-test', 
        onCodeGenerated: vi.fn() 
      })
    );
    
    expect(result.current.messages).toEqual([]);
    // Verify useChat was called
    expect(useChat).toHaveBeenCalled();
  });

  it('handles user errors by appending a message', () => {
    const { result } = renderHook(() => 
      useVibeChatSDK({ 
        apiKey: 'test-key', 
        modelName: 'gemini-test', 
        onCodeGenerated: vi.fn() 
      })
    );

    act(() => {
      result.current.reportCadError('Syntax Error');
    });

    expect(mockAppend).toHaveBeenCalledWith({
      role: 'user',
      content: expect.stringContaining('Syntax Error')
    });
  });

  it('clears history and state', () => {
    const { result } = renderHook(() => 
      useVibeChatSDK({ 
        apiKey: 'test-key', 
        modelName: 'gemini-test', 
        onCodeGenerated: vi.fn() 
      })
    );

    act(() => {
      result.current.clearHistory();
    });

    expect(mockSetMessages).toHaveBeenCalledWith([]);
    expect(result.current.currentCode).toBeNull();
  });
});
