## 2024-05-22 - [Pyodide Worker Sandboxing]
**Vulnerability:** Unrestricted network access in Pyodide Web Worker.
**Learning:** Pyodide workers have full access to `fetch` and `XHR` by default, allowing malicious scripts to exfiltrate data.
**Prevention:** Explicitly override `fetch`, `XMLHttpRequest`, and `WebSocket` on the `self` object after Pyodide initialization.
