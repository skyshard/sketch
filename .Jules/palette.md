## 2025-02-23 - Accessibility Pattern: Form Labels
**Learning:** Found critical inputs (API Key) using `div` elements as labels without `htmlFor` association, decoupling the label from the control for screen readers.
**Action:** When working on forms in this repo, always check for semantic `<label>` elements and add them if missing.
