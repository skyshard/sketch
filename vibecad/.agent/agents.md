# VibeCAD Agent Context

> **Mission**: Empower users to generate, visualize, and refine 3D parametric models in the browser using AI.

## 🚀 Quick Start for Agents

**First time in this project?** Run `/init` or read this file first.

## 🧠 Memory & Context

- **Project**: Parametric CAD tool using `build123d` (Python) + Pyodide (WASM) + React 19.
- **State**: Stable on Vercel AI SDK (`@ai-sdk/react`) + Shadcn UI.
- **Constraint**: Client-side only. No backend. User provides Gemini API key.

## 🏗️ Architecture

| Layer     | Technology                                                        |
| --------- | ----------------------------------------------------------------- |
| **UI**    | Shadcn UI (Button, Input, Card, Select, ScrollArea) + Tailwind v4 |
| **AI**    | Vercel AI SDK `useChat` with custom `fetch` adapter for Gemini    |
| **CAD**   | Web Worker running Pyodide `v0.29.2` + `build123d`                |
| **Theme** | CSS Variables in `index.css` (OKLCH dark palette)                 |

### Key Files

| File                        | Purpose                                              |
| --------------------------- | ---------------------------------------------------- |
| `src/lib/gemini-adapter.ts` | System prompt + Gemini client-side streaming adapter |
| `src/components/ui/*`       | Shadcn primitives (do not modify directly)           |
| `src/components/*.tsx`      | App-specific components using Shadcn                 |
| `src/workers/cad.worker.ts` | Pyodide + build123d execution                        |
| `src/App.tsx`               | Main application with useChat integration            |

## 📏 Standards

1. **Type Safety**: Minimize `any`. Document justification when unavoidable (e.g., AI SDK type mismatches).
2. **Components**: Use Shadcn UI components. Custom styling via `className` props or CSS variables.
3. **Generative Loop**:
   - System prompt enforces `Box(l,w,h)` positional args (see `gemini-adapter.ts`).
   - CAD errors are displayed in UI with user-triggered retry.
4. **Imports**: Use `@/` alias for `src/` (configured in `tsconfig.json` + `vite.config.ts`).
5. **Models**: Use `gemini-2.5-flash` (default) or `gemini-2.5-pro`. Keep ModelSelector in sync.

## 🧪 Testing

- **Framework**: Vitest + React Testing Library.
- **Run**: `npm test` before committing. Use `/verify` workflow.
- **Coverage**: Component tests should verify render and key interactions.
- **Gap**: Integration tests for submit flows not yet implemented.

## 📁 Workflows

Available workflows in `.agent/workflows/`:

- `/init` - Read project context at session start
- `/verify` - Run build + tests before committing

## 🗓️ Recent Changes

- [x] Migrated UI to Shadcn (Button, Card, Select, ScrollArea, etc.)
- [x] System prompt moved to `src/lib/gemini-adapter.ts`
- [x] Fixed `append is not a function` error
- [x] Added localStorage persistence for API key
- [x] Added loading overlay during CAD initialization
- [ ] Add integration tests for submit flows

## 📚 Quick Reference

```bash
# Run dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```
