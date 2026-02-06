## 2024-05-22 - Missing labels on compact UI
**Learning:** Compact, icon-only components (like `RefineInput`) often lack accessible names, making them invisible to screen readers despite having visual placeholders/icons.
**Action:** Always add `aria-label` to icon-only buttons and label-less inputs, and consider adding `title` for mouse users to replicate the tooltip effect without extra dependencies.
