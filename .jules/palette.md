## 2025-02-12 - Missing Accessible Labels on Form Inputs
**Learning:** Found multiple form inputs (ApiKeyInput, RefineInput) relying on `placeholder` or detached text without proper `<label>` association or `aria-label`. This breaks accessibility for screen reader users.
**Action:** When creating or modifying form inputs in this codebase, always ensure a `<label>` with `htmlFor` exists, or use `aria-label` if a visual label is not possible.
