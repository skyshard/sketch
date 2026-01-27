## 2024-05-23 - Manual Memoization in Chat Lists
**Learning:** React Compiler is explicitly disabled in this project. High-frequency updates (like chat streaming) cause severe re-rendering of the entire list if components are not manually memoized.
**Action:** Always extract list items (like chat messages) into separate `React.memo` components when handling streaming data or frequent updates.
