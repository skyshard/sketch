# Architecture & Integration Guide

## Vercel AI SDK Integration

We use the Vercel AI SDK (`ai` and `@ai-sdk/react`) to manage the agent loop.

### Core Components

- **Client**: `useChat` hook manages the conversation state, streaming, and UI updates.
- **Server**: A standard API route (e.g., `/api/chat`) that handles the request and streams the response.
- **Tools**: While the current CAD generation is text-based, we aim to move to **Model-Code-Tools** pattern where the Python code generation is a "tool call" that the UI executes.

### Data Flow

1. **User** types a prompt ("Make a coffee mug").
2. **Client** calls `/api/chat` with message history.
3. **Server** prompts Gemini.
4. **Gemini** streams Python code back.
5. **Client** parses the stream. When a code block is detected/completed:
   a. It is extracted.
   b. Sent to `useCadEngine` (Web Worker).
   c. Executed in Pyodide.
6. **Worker** returns mesh (success) or error.
7. **Client** (Future State): If error, automatically appends "system" message with error details to the chat to trigger self-correction.

## Directory Structure (Migration Target)

```
vibecad/
├── .agent/               # Agent documentation
├── src/
│   ├── app/              # Next.js App Router (if migrating to Next)
│   │   └── api/chat/     # API Route
│   ├── components/       # UI Components
│   │   ├── chat/         # Chat-specific (MessageList, Input)
│   │   └── viewport/     # 3D Viewport
│   ├── lib/              # Shared utilities
│   │   └── cad/          # CAD Engine logic
│   └── prompts/          # System prompts
└── ...
```

## Tooling

- **package.json**: Must include `ai` and `@ai-sdk/google`.
- **Env**: `GOOGLE_GENERATIVE_AI_API_KEY` stored securely (server-side).

## "Antigravity" Compatibility

To ensure this repo works well with automated agents:

1. **Task Boundaries**: Agents should create specific tasks in `.agent/tasks/` if not using the default task memory.
2. **Context Loading**: Agents should always read `.agent/docs/project_context.md` first.
3. **Self-Correction**: Agents must use the `npm run build` command as a verification step.
