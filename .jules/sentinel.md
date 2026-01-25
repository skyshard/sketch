## 2026-01-25 - [Sandbox Network Lockdown]
**Vulnerability:** Pyodide workers have default access to network APIs (`fetch`, `XMLHttpRequest`), potentially allowing malicious generated code to exfiltrate data.
**Learning:** Workers share the same origin as the main script and can make same-origin requests or CORS-allowed requests. Sandboxing requires explicitly disabling these APIs.
**Prevention:** Override `self.fetch` and `self.XMLHttpRequest` with throwing stubs immediately after necessary initialization (e.g. package loading) is complete.
