## 2024-05-23 - Web Worker Network Sandbox
**Vulnerability:** Web Workers executing untrusted code (e.g. Pyodide with LLM scripts) can access network APIs (`fetch`, `XMLHttpRequest`) to exfiltrate data or launch attacks.
**Learning:** Workers share the same origin as the main page but run in a separate scope. Network access can be blocked by overriding global constructors (`fetch`, `XMLHttpRequest`, `WebSocket`, `Worker`, `importScripts`) with error-throwing implementations *after* initialization.
**Prevention:** Implement a `enableNetworkSandbox()` utility that overrides these globals and call it immediately after the worker has loaded its necessary dependencies.
