## 2025-02-14 - Icon-only buttons
**Learning:** Icon-only buttons (like the "Refine" wand) are frequent accessibility traps. They visually communicate function but are invisible to screen readers without explicit `aria-label`.
**Action:** Audit all `size="icon"` buttons in the codebase and ensure they have `aria-label` or `sr-only` text.
