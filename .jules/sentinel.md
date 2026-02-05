## 2025-05-15 - Missing Security Controls
**Vulnerability:** The `enableNetworkSandbox` security control, mentioned in documentation/memory as critical for the CAD worker, was completely missing from the codebase. The worker had unrestricted network access.
**Learning:** Documentation and memory can drift from codebase reality. A feature "documented" as present might not exist.
**Prevention:** Always verify the existence of security controls by inspecting the code, not just relying on documentation. Automated regression tests should verify security controls are active.
