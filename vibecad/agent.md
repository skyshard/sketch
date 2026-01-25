# Agent Guidelines for VibeCAD

## Project Overview

VibeCAD is a browser-based parametric CAD application that uses AI to generate 3D models from natural language descriptions. It runs entirely in the browser using WebAssembly.

## Tech Stack

| Component      | Technology                                |
| -------------- | ----------------------------------------- |
| Frontend       | React 19 + TypeScript                     |
| Build          | Vite 7                                    |
| Styling        | Tailwind CSS v4                           |
| 3D Rendering   | Three.js via @react-three/fiber           |
| CAD Engine     | build123d + OCP.wasm (OpenCascade)        |
| Python Runtime | Pyodide 0.29.2 (WebAssembly)              |
| AI             | Google Gemini API (@google/generative-ai) |

## Directory Structure

```
vibecad/
├── src/
│   ├── components/     # React UI components
│   ├── hooks/          # Custom React hooks
│   ├── workers/        # Web Workers (Pyodide/CAD)
│   ├── index.css       # Tailwind entry point
│   └── main.tsx        # App entry
├── postcss.config.js   # PostCSS with @tailwindcss/postcss
├── tailwind.config.js  # Tailwind configuration
└── vite.config.ts      # Vite configuration
```

## Critical Guidelines

### Tailwind CSS v4

- **DO**: Use `@import "tailwindcss"` in CSS files
- **DON'T**: Use old `@tailwind base/components/utilities` directives
- **PostCSS**: Must use `@tailwindcss/postcss`, not `tailwindcss` directly

### build123d Python API

When generating or modifying the AI system prompt, remember:

```python
# CORRECT - Positional arguments
Box(50, 30, 20)  # length, width, height
Cylinder(10, 50)  # radius, height
Torus(30, 5)      # major_radius, minor_radius

# WRONG - Keyword arguments
Box(width=50, depth=30, height=20)  # ❌ Will fail!
```

**Positioning:**

- Use `.move(Pos(x, y, z))` or `Pos(x, y, z) * shape`
- **DON'T** use `.locate()` - it doesn't exist in current build123d

### Pyodide Version

- Must match between `package.json` and `cad.worker.ts` CDN URL
- Currently: `v0.29.2`
- CDN: `https://cdn.jsdelivr.net/pyodide/v0.29.2/full/`

### Gemini API Models (Free Tier)

Only these models work with free API keys:

- `gemini-2.5-flash`
- `gemini-3-flash`

Older models (1.5, 2.0) are deprecated or quota-restricted.

## Common Tasks

### Adding a New Component

1. Create in `src/components/`
2. Use Tailwind classes for styling
3. Export from component file
4. Import in App.tsx

### Modifying CAD Generation

1. Edit system prompt in `src/hooks/useVibeService.ts`
2. Test with simple prompts first ("a cube", "a cylinder")
3. Check browser console for Python errors

### Debugging CAD Errors

1. Generated code appears in sidebar "Generated Code" section
2. Python errors show in the Error panel
3. Check `cad.worker.ts` for STL export logic

## Development Commands

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build
npm run preview  # Preview production build
```

## Testing Checklist

Before committing changes:

- [ ] `npm run build` passes without errors
- [ ] UI renders with proper Tailwind styles
- [ ] CAD engine initializes (status shows "Ready")
- [ ] Simple prompt generates a model ("a box")
