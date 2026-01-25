# VibeCAD Agent Context

> **Mission**: Empower users to generate, visualize, and refine 3D parametric models in the browser using AI.

## 🧠 Memory & Context

- **Project**: Parametric CAD tool using `build123d` (Python) + Pyodide (WASM) + React 19.
- **State**: Migrating to Vercel AI SDK (`@ai-sdk/react`) for agent loop.
- **Constraint**: Client-side only. No backend. User provides Gemini API key.

## 🏗️ Architecture

- **Frontend**: React 19, Vite, Tailwind v4
- **AI**: Vercel AI SDK (`useChat` with custom client-side fetch provider)
- **CAD**: Web Worker running Pyodide `v0.29.2` + `build123d`
- **Styling**: "Vibe"-first (Dark mode, glassmorphism, `bg-[#0a0a0a]`)

## 📏 Standards

1. **Type Safety**: No `any` without explicit justification (e.g. Pyodide boundary).
2. **Generative Loop**:
   - System prompt must enforce `Box(l,w,h)` positional args.
   - Errors from CAD worker must be fed back to user/AI context.
   - **User triggers retries** (save quota).
3. **Docs**: Maintain this file as the single source of truth for agents.

## 🧪 Testing

- **Framework**: Vitest + React Testing Library.
- **Requirement**: New components **MUST** have a corresponding `.test.tsx` file.
- **Integration**: Verify key flows (Chat -> Render) manually or via E2E if configured.
- **Run**: `npm test` before submitting changes.

## 🗓️ Task Status (Active)

- [x] Fix TypeScript errors in `useVibeChatSDK` and `App.tsx`
- [x] Ensure `useChat` works without `api` endpoint (custom `fetch`)
- [x] Verify ChatHistory renders Vercel SDK messages correctly
- [ ] Add more unit tests for hooks

## 📚 References

- **System Prompt**: `src/hooks/useVibeChatSDK.ts` (needs moving to `src/prompts/`)
- **Worker**: `src/workers/cad.worker.ts`
