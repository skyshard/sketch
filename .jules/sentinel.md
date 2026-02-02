## 2025-02-12 - Web Worker Network Sandboxing
**Vulnerability:** Unrestricted network access in Pyodide workers allowed potential data exfiltration by user scripts.
**Learning:** Web Workers inherit the origin's network capabilities. To sandbox them effectively, global network APIs (`fetch`, `XMLHttpRequest`, `WebSocket`, `Worker`) must be overridden *after* necessary initialization (like package installation) but *before* user code execution.
**Prevention:** Implement a reusable `enableNetworkSandbox()` function that throws errors on network access, and invoke it immediately after worker initialization.
