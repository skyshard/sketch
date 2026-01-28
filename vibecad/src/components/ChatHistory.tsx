import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Bot, AlertCircle, Loader2 } from "lucide-react"
import { memo } from "react"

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

// Optimization: Memoize individual message items to prevent unnecessary re-renders
// of the entire list when new messages are added or when the parent component re-renders.
// This is especially important as the message history grows.
const MessageItem = memo(({ message }: { message: Message }) => {
  return (
    <Card
      className={`p-3 text-xs border-none shadow-none ${
        message.role === 'user'
          ? 'bg-primary/10 text-primary-foreground'
          : message.role === 'data'
          ? 'bg-destructive/10 text-destructive'
          : 'bg-muted/50 text-muted-foreground'
      }`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        {message.role === 'user' ? (
          <User className="h-3 w-3" />
        ) : message.role === 'data' ? (
          <AlertCircle className="h-3 w-3" />
        ) : (
          <Bot className="h-3 w-3" />
        )}
        <span className="font-semibold text-[10px] uppercase tracking-wide opacity-70">
          {message.role === 'user' ? 'You' : message.role === 'data' ? 'Error' : 'AI'}
        </span>
        <span className="ml-auto text-[9px] opacity-50">
           {message.createdAt ? message.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
        </span>
      </div>
      <p className="leading-relaxed whitespace-pre-wrap">
        {message.role === 'assistant' && (message.content.includes("Box(") || message.content.includes("from build123d"))
          ? <span className="italic opacity-80">Generated code logic...</span>
          : message.content
        }
      </p>
    </Card>
  );
});
MessageItem.displayName = 'MessageItem';

export function ChatHistory({ messages, isGenerating }: ChatHistoryProps) {
  if (messages.length === 0 && !isGenerating) {
    return null;
  }

  return (
    <div className="flex flex-col h-[300px]">
      <div className="flex items-center justify-between mb-2 px-1">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Conversation
        </h3>
        <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-normal">
          {messages.length} messages
        </Badge>
      </div>
      
      <ScrollArea className="flex-1 pr-3 -mr-3">
        <div className="space-y-3 pb-4">
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
          
          {isGenerating && (
             <div className="flex items-center gap-2 p-2 px-3 text-xs text-muted-foreground animate-pulse">
                <Loader2 className="h-3 w-3 animate-spin"/>
                <span>Thinking...</span>
             </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
