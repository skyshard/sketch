# Palette's Journal

## 2026-01-28 - Semantic Labels for Inputs
**Learning:** Found critical inputs (like API keys) using visual-only labels (div/span) instead of semantic `<label>` elements. This breaks accessibility for screen readers and reduces usability (clicking label doesn't focus input).
**Action:** Always check form inputs for proper `htmlFor` and `id` association. Use `cursor-pointer` on labels to indicate interactivity.
