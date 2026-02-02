## 2024-05-23 - Accessibility Gaps in Form Components
**Learning:** Several form components (RefineInput, ModelSelector, ApiKeyInput) lack proper <label> elements or aria-label attributes, relying on placeholders or non-semantic spans. Icon-only buttons also lack accessible names.
**Action:** When touching form components, check for accessible names. Use aria-label for icon-only buttons and ensure inputs have associated labels (visible or hidden).
