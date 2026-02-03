## 2025-05-18 - Icon-Only Buttons and Accessibility
**Learning:** Icon-only buttons (like the wand icon in RefineInput) are completely invisible to screen readers without explicit labels. Visual affordance is not enough.
**Action:** Always add `aria-label` and `title` (for mouse tooltip) to any button that relies solely on an icon for meaning. This ensures both screen reader users and mouse users who might be unsure of the icon's meaning are supported.
