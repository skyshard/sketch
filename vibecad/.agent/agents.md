# VibeCAD Agent Context

> **Mission**: Empower users to generate, visualize, and refine 3D parametric models in the browser using AI.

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

## 📏 Standards

1. **Type Safety**: Minimize `any`. Document justification when unavoidable (e.g., AI SDK type mismatches).
2. **Components**: Use Shadcn UI components. Custom styling via `className` props or CSS variables.
3. **Generative Loop**:
   - System prompt enforces `Box(l,w,h)` positional args (see `gemini-adapter.ts`).
   - CAD errors are displayed in UI with user-triggered retry.
4. **Imports**: Use `@/` alias for `src/` (configured in `tsconfig.json` + `vite.config.ts`).

## 🧪 Testing

- **Framework**: Vitest + React Testing Library.
- **Run**: `npm test` before committing.
- **Coverage**: Component tests should verify render and key interactions.
- **Gap**: Integration tests for submit flows not yet implemented.

## 🗓️ Recent Changes

- [x] Migrated UI to Shadcn (Button, Card, Select, ScrollArea, etc.)
- [x] System prompt moved from wrapper hook to `src/lib/gemini-adapter.ts`
- [x] Simplified `App.tsx` layout using semantic Shadcn components
- [x] `index.css` now uses OKLCH-based CSS variables for theming
- [ ] Add tests for refactored components (PromptInput, ModelSelector, etc.)

## 📚 Quick Reference

```bash
# Run dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```
