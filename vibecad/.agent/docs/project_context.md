# VibeCAD Project Context

## Mission

VibeCAD is an AI-powered parametric CAD application that democratizes 3D modeling. It enables users to generate, visualize, and refine 3D geometry using natural language, running entirely in the browser for privacy and speed.

## Core Philosophy

1. **Browser-First**: No backend required for CAD kernels. We use WebAssembly (Pyodide + OCP) to run powerful CAD logic locally.
2. **AI-Native**: The interface is designed around the conversation with the AI, not just static tools.
3. **Iterative**: The workflow assumes the first result is rarely perfect. The system is built for refinement loops.
4. **Transparent**: We show the generated Python code so users can learn and verify.

## Architecture Guidelines

- **Frontend**: React 19, TypeScript, Vite, Tailwind v4
- **CAD Kernel**: build123d (Python) running in Pyodide Web Worker
- **AI Integration**: Vercel AI SDK (@ai-sdk/react) connecting to Google Gemini
- **State Management**: React Hooks + Web Worker messaging

## User Persona

- **The "Viber"**: A creative user who wants to visualize ideas quickly without learning complex CAD tools.
- **The Maker**: A 3D printing enthusiast who needs precise parametric models but wants to speed up the initial draft.

## Key Constraints

- **Performance**: 3D rendering and Python execution are heavy. We must keep the main thread unblocked.
- **Quota Management**: We rely on Gemini Free Tier. We must handle rate limits gracefully.
- **Context Window**: We must manage conversation history carefully to fit within token limits.
