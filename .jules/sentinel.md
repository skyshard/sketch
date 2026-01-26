## 2024-05-21 - Pyodide Network Sandboxing
**Vulnerability:** Pyodide workers have full access to `fetch` and `XMLHttpRequest` by default, allowing malicious scripts to exfiltrate data.
**Learning:** Network sandboxing must be applied *after* Pyodide initialization (which requires network for package loading) but *before* user code execution.
**Prevention:** Override global network functions with stubs that throw errors in the worker scope immediately after initialization.
