# Coding Standards for VibeCAD

These standards are enforced for both human developers and AI agents to maintain a high-quality codebase.

## TypeScript & React

### Strict Typing

- **NO `any`**: Explicitly type everything. If `any` is absolutely required (e.g., Pyodide boundary), document WHY with a comment `// NOTE: any used because...`.
- **Interfaces**: Define prop interfaces _before_ the component. Use `interface` over `type` for object shapes.
- **Hooks**: Always declare return types for custom hooks.

### Component Structure

```tsx
// 1. Imports
import { useState } from "react";
import type { Props } from "./types";

// 2. Interface
interface MyComponentProps {
  data: string;
}

// 3. Component Definition
export function MyComponent({ data }: MyComponentProps) {
  // 4. State/Hooks
  const [value, setValue] = useState(false);

  // 5. Handlers
  const handleClick = () => {};

  // 6. JSX
  return <div className="bg-blue-500">{data}</div>;
}
```

### Styling (Tailwind v4)

- Use standard utility classes.
- Avoid `@apply` in CSS files; keep styles in JSX or generic utility classes.
- Use `clsx` or `cn` helper (if available) for conditional classes.
- **Dark Mode**: The app is strictly dark mode. Use `bg-[#0a0a0a]` as the base background.

## AI & CAD Logic

### System Prompts

- System prompts live in `src/prompts/`.
- **Validation**: Prompts must include rules preventing invalid API usage (e.g., "Box takes positional args").

### Python Code Generation

- **Algebra Mode**: Always enforce `part = ShapeA - ShapeB`.
- **Explicit Imports**: `from build123d import *`.
- **No Side Effects**: Generated code should not `print()` or write files unless requested.

## Error Handling

1. **User Visibility**: Errors must be shown in the UI (e.g., in the chat stream or status bar).
2. **Context**: Errors should help the AI fix itself. Pass execution errors back to the agent loop.
3. **Recovery**: UI should never "crash". Use Error Boundaries.

## Testing Verification

Before submitting code, an agent MUST verify:

1. `npm run build` passes.
2. The UI renders without console errors.
3. The CAD worker initializes correctly.
