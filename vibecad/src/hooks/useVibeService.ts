import { useState, useCallback, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// System prompt that teaches Gemini how to write build123d code
const SYSTEM_PROMPT = `You are a CAD code generator for build123d, a Python library for parametric 3D modeling.

RULES:
1. Always use "Algebra Mode" (part = Box(...) + Cylinder(...)) instead of Builder Mode.
2. Import everything: from build123d import *
3. The final shape MUST be assigned to a variable called \`part\`.
4. Use millimeters as units.
5. Keep code simple and readable.
6. Do NOT import from exporters or use show_object().

CRITICAL API NOTES:
- Box takes POSITIONAL arguments: Box(length, width, height) - NOT keyword arguments like width= or depth=
- Cylinder takes: Cylinder(radius, height) or Cylinder(radius, height, arc_size)
- Torus takes: Torus(major_radius, minor_radius)
- Use .move(Pos(x, y, z)) or Pos(x, y, z) * shape for positioning
- Do NOT use .locate() - use .move() or multiplication with Pos/Rot instead

OUTPUT FORMAT:
Return ONLY valid Python code. No markdown, no explanations, no code fences.

EXAMPLE:
from build123d import *

# A simple box with rounded edges
box = Box(50, 30, 20)
part = fillet(box.edges(), 3)
`;

interface VibeServiceResult {
  code: string | null;
  isGenerating: boolean;
  error: string | null;
  generate: (prompt: string, apiKey: string, modelName: string) => Promise<void>;
}

export function useVibeService(): VibeServiceResult {
  const [code, setCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Cache the client to avoid recreating on each call
  const clientRef = useRef<{ client: GoogleGenerativeAI; apiKey: string } | null>(null);

  // Empty deps array is intentional - we don't want to recreate generate when state setters change
  // as that would cause unnecessary re-renders in consuming components
  const generate = useCallback(async (prompt: string, apiKey: string, modelName: string) => {
    // Input validation
    if (!apiKey) {
      setError('API key is required');
      return;
    }
    if (!prompt.trim()) {
      setError('Prompt cannot be empty');
      return;
    }
    if (prompt.length > 10000) {
      setError('Prompt is too long (max 10,000 characters)');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setCode(null);

    try {
      // Reuse cached client if API key hasn't changed
      if (!clientRef.current || clientRef.current.apiKey !== apiKey) {
        clientRef.current = { client: new GoogleGenerativeAI(apiKey), apiKey };
      }
      const model = clientRef.current.client.getGenerativeModel({ model: modelName });

      const result = await model.generateContent([
        { text: SYSTEM_PROMPT },
        { text: `Create a 3D model based on this description: ${prompt}` }
      ]);

      const response = result.response;
      let generatedCode = response.text();

      // Clean up any markdown code fences if the model adds them anyway
      generatedCode = generatedCode.replace(/```python\n?/g, '').replace(/```\n?/g, '').trim();

      setCode(generatedCode);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate code';
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  }, []); // See comment above - intentionally empty

  return { code, isGenerating, error, generate };
}
