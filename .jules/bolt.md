# Bolt's Journal

## 2024-05-24 - [Initial Optimization]
**Learning:** React 19 is used in this project, but React Compiler is explicitly disabled in the template. Manual memoization (`React.memo`, `useMemo`) is still necessary for performance, especially for heavy components like 3D viewports that shouldn't re-render during high-frequency updates (like streaming chat responses).
**Action:** Always check for React Compiler status in `README.md` or config before assuming automatic optimization. Continue to apply standard React performance patterns when compiler is absent.
