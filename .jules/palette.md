## 2024-05-24 - Accessibility on Compact Forms
**Learning:** Compact forms (like the Refine input) often use icon-only buttons and unlabeled inputs for layout reasons. These are accessibility black holes without explicit `aria-label` attributes.
**Action:** Always verify `aria-label` is present on `size="icon"` buttons and inputs that lack visible `<label>` elements. Use `title` attribute on icon-only buttons for mouse users as a lightweight tooltip.
