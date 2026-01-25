# VibeCAD Code Review Guide

## Review Categories

### 1. TypeScript & React Practices

| Check             | Severity        | Description                                               |
| ----------------- | --------------- | --------------------------------------------------------- |
| Type Safety       | 🔴 Critical     | No `any` types except where unavoidable (Pyodide interop) |
| Hook Dependencies | 🔴 Critical     | All `useEffect`/`useCallback`/`useMemo` deps correct      |
| Component Props   | 🟡 Important    | Props interfaces defined, not inline                      |
| State Management  | 🟡 Important    | State lifted appropriately, no prop drilling              |
| Memoization       | 🟢 Nice-to-have | Expensive computations wrapped in `useMemo`               |

### 2. Error Handling

| Check         | Severity        | Description                               |
| ------------- | --------------- | ----------------------------------------- |
| Try-Catch     | 🔴 Critical     | Async operations wrapped in try-catch     |
| User Feedback | 🔴 Critical     | Errors displayed to user, not just logged |
| Error Types   | 🟡 Important    | Specific error types, not generic strings |
| Recovery      | 🟢 Nice-to-have | Graceful degradation when possible        |

### 3. Security

| Check            | Severity     | Description                                       |
| ---------------- | ------------ | ------------------------------------------------- |
| API Keys         | 🔴 Critical  | Never hardcoded, stored in localStorage safely    |
| XSS Prevention   | 🔴 Critical  | No `dangerouslySetInnerHTML` without sanitization |
| Input Validation | 🟡 Important | User inputs validated before use                  |

### 4. Performance

| Check                | Severity     | Description                               |
| -------------------- | ------------ | ----------------------------------------- |
| Re-render Prevention | 🟡 Important | Callbacks memoized, objects not recreated |
| Bundle Size          | 🟡 Important | No unnecessary large imports              |
| Web Worker Usage     | 🟡 Important | Heavy computation off main thread         |

### 5. Code Organization

| Check                 | Severity        | Description                               |
| --------------------- | --------------- | ----------------------------------------- |
| Single Responsibility | 🟡 Important    | Components/hooks do one thing well        |
| File Structure        | 🟢 Nice-to-have | Logical grouping of related files         |
| Naming Conventions    | 🟢 Nice-to-have | Consistent naming (camelCase, PascalCase) |

### 6. AI/Prompt Engineering

| Check           | Severity        | Description                              |
| --------------- | --------------- | ---------------------------------------- |
| Prompt Clarity  | 🔴 Critical     | System prompt is unambiguous             |
| API Constraints | 🔴 Critical     | Document API limitations in prompt       |
| Output Format   | 🟡 Important    | Expected output format clearly specified |
| Examples        | 🟢 Nice-to-have | Include working examples in prompt       |

---

## Review Process

1. **Read the file top-to-bottom** - Understand structure first
2. **Check imports** - Unused? Missing type-only markers?
3. **Review types** - Any `any` that could be typed?
4. **Examine hooks** - Dependencies correct?
5. **Test mentally** - What happens on error? Edge cases?
6. **Consider UX** - Loading states? Error feedback?

## Findings Template

```markdown
### [filename]

**Grade**: A/B/C/D/F

| Issue       | Severity | Line(s) | Fix           |
| ----------- | -------- | ------- | ------------- |
| Description | 🔴/🟡/🟢 | L##     | Suggested fix |

**Summary**: Brief overall assessment
```
