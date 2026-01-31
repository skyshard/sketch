## 2025-02-14 - Network Sandboxing Gap
**Vulnerability:** The CAD worker was executing Python code without network restrictions, despite memory claiming sandboxing existed.
**Learning:** Memory/Documentation can drift from reality. Always verify security controls exist in code.
**Prevention:** Implement explicit security modules and verify their integration in the codebase.
