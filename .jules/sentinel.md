## 2025-02-18 - Missing Worker Sandboxing & TypeScript Overrides
**Vulnerability:** The CAD worker (`cad.worker.ts`) was documented as network-sandboxed but the implementation file (`security.ts`) was missing, allowing full network access to potential malicious scripts.
**Learning:** Documentation and memory can drift from reality. Always verify critical security controls (like sandboxes) exist in the codebase, not just in docs. Also, overriding `globalThis` properties in TypeScript requires careful use of `@ts-expect-error` with descriptions to satisfy linters while bypassing read-only checks.
**Prevention:** Add automated tests that specifically check for the existence and efficacy of security controls (like the `security.test.ts` I added), rather than assuming they exist.
