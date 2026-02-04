# Sentinel's Journal

## 2025-02-14 - Network Sandboxing for Web Workers
**Vulnerability:** User-generated code executed in Web Workers (via Pyodide) had unrestricted access to the network via `fetch`, `XMLHttpRequest`, and `WebSocket`. This allows potential exfiltration of local data or SSRF attacks if the user code is malicious (or if the user is tricked into running it).
**Learning:** Pyodide relies on `fetch` for loading packages (`micropip`), so sandboxing must be applied *after* initialization but *before* user code execution. Also, overriding `Worker` prevents escaping the sandbox by spawning new workers.
**Prevention:** Implemented a `enableNetworkSandbox()` utility that overrides these global objects with functions that throw errors. This is called immediately after `micropip` installs dependencies.
