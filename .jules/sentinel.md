## 2026-01-28 - Network Sandbox in Web Workers
**Vulnerability:** The Pyodide worker executed arbitrary Python code without network restrictions, allowing potential data exfiltration.
**Learning:** Web Workers inherit network capabilities (fetch, XHR, WS). Pyodide exposes these via Python libraries. Simple `self.fetch = ...` override is effective but must be applied *after* Pyodide loads its own packages.
**Prevention:** Always implement a "lockdown" phase in workers that run untrusted code, immediately after initialization.
