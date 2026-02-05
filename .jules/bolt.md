## 2024-05-23 - [R3F Viewport Memoization]
**Learning:** React Three Fiber `Canvas` components sitting in a high-frequency update tree (e.g., chat streaming state in `App.tsx`) cause expensive re-renders on every state change. `React.memo` is essential here even if the 3D scene props (`mesh`) don't change.
**Action:** Always wrap R3F-heavy components in `React.memo` if they are children of components with frequent state updates (like inputs or streams). Verify memoization with `$$typeof` checks in tests.
