## 2025-01-28 - ChatHistory List Re-renders
**Learning:** In chat applications with streaming responses, the entire message list re-renders on every token update if list items aren't memoized.
**Action:** Extract list items to `React.memo` components to ensure O(1) updates for new tokens/messages instead of O(N).
