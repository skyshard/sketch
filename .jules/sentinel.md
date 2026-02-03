## 2025-02-12 - Web Worker Network Sandbox
**Vulnerability:** The Pyodide worker (`cad.worker.ts`) had unrestricted network access, allowing potential execution of malicious Python code (e.g. data exfiltration).
**Learning:** Web Workers inherit `fetch` and other network capabilities. Initializing Pyodide does not automatically sandbox the environment.
**Prevention:** Explicitly override global network objects (`fetch`, `XMLHttpRequest`, `WebSocket`, `Worker`) with throwing functions immediately after necessary dependency loading is complete.
