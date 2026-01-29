## 2026-01-25 - [Pyodide Worker Sandboxing]
**Vulnerability:** Unrestricted network access in Pyodide worker allowed potential data exfiltration by executing Python scripts.
**Learning:** Network sandboxing (overriding `fetch`) must be applied *after* Pyodide initialization (`loadPyodide`, `loadPackage`) because Pyodide itself uses `fetch` to load the WASM runtime and packages. Applying it too early breaks the worker startup.
**Prevention:** Always verify initialization dependencies before applying restrictive security controls.
