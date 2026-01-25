
interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'data' | string;
  content: string;
  createdAt?: Date;
}

interface ChatHistoryProps {
  messages: Message[];
  isGenerating: boolean;
}

export function ChatHistory({ messages, isGenerating }: ChatHistoryProps) {
  if (messages.length === 0 && !isGenerating) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Conversation
        </h3>
      </div>
      
      <div className="space-y-2 max-h-[200px] overflow-y-auto scrollbar-hide">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-2 rounded-lg text-xs ${
              message.role === 'user'
                ? 'bg-blue-500/10 border border-blue-500/20 text-blue-200'
                : message.role === 'data'
                ? 'bg-red-500/10 border border-red-500/20 text-red-300'
                : 'bg-white/5 border border-white/10 text-gray-300'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-[10px] uppercase tracking-wide">
                {message.role === 'user' ? '👤 You' : message.role === 'data' ? '⚠️ Error' : '🤖 AI'}
              </span>
              <span className="text-[9px] text-gray-500">
                {message.createdAt ? message.createdAt.toLocaleTimeString() : ''}
              </span>
            </div>
            <p className="leading-relaxed">
              {message.role === 'assistant' && (message.content.includes("Box(") || message.content.includes("from build123d"))
                ? 'Generated code ✓' 
                : message.content.length > 150 
                  ? `${message.content.slice(0, 150)}...` 
                  : message.content
              }
            </p>
          </div>
        ))}
        
        {isGenerating && (
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs animate-pulse">
            <div className="flex items-center gap-2">
              <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>Generating...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
