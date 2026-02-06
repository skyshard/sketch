## 2024-10-27 - Web Worker Network Sandbox Pattern
**Vulnerability:** Default Web Workers have unrestricted access to network APIs (`fetch`, `XMLHttpRequest`), allowing potentially malicious scripts executed within the worker (e.g., via Pyodide) to exfiltrate data.
**Learning:** Pyodide relies on the host environment's network APIs. Simply loading Pyodide doesn't sandbox the network. We must manually override these APIs in the worker global scope (`self`) *after* the environment is initialized but *before* user code runs.
**Prevention:** Implement a `enableNetworkSandbox()` function that overrides `fetch`, `XMLHttpRequest`, `WebSocket`, `Worker`, and `importScripts` with error-throwing functions. Call this function immediately after dependency loading is complete.
