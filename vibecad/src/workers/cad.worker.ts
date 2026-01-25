/**
 * CAD Worker - Runs Pyodide with build123d for 3D model generation
 * 
 * NOTE: `any` types are used in this file because:
 * 1. Pyodide's TypeScript types are incomplete for dynamic Python interop
 * 2. The mesh data is a raw STL string that Three.js parses
 * 3. Python execution results are inherently untyped at the TS boundary
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { loadPyodide, type PyodideInterface } from "pyodide";

// Define the shape of messages we send TO the worker
export type WorkerMessage =
  | { type: "INIT" }
  | { type: "RUN"; script: string; params: Record<string, unknown> };

// Define the shape of messages we receive FROM the worker
export type WorkerResponse =
  | { type: "READY" }
  | { type: "SUCCESS"; mesh: string } // STL string data
  | { type: "ERROR"; error: string };

// Pyodide instance - typed as PyodideInterface | null
let pyodide: PyodideInterface | null = null;

async function initPyodide() {
  try {
    pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.29.2/full/",
    });

    // Install necessary packages
    // Note: In a real scenario we might need to load from local wheel or specific URL
    // for build123d and OCP if they aren't in default pyodide repo (which they aren't often)
    // For now, we'll just set up the environment.
    await pyodide.loadPackage("micropip");
    const micropip = pyodide.pyimport("micropip");

    // Set index URLs for OCP.wasm
    await micropip.set_index_urls([
      "https://yeicor.github.io/OCP.wasm",
      "https://pypi.org/simple",
    ]);

    // Install build123d (and implicit OCP dependency)
    // Note: We might need specific version pinning eventually, but let's try latest.
    await micropip.install(["build123d", "sqlite3"]);

    // 🔒 SECURITY: Disable network access to prevent data exfiltration
    // This sandbox enhancement ensures generated code cannot send data to external servers
    // @ts-ignore
    self.fetch = () => Promise.reject(new Error("Network access disabled for security"));
    // @ts-ignore
    self.XMLHttpRequest = class {
      open() { throw new Error("Network access disabled for security"); }
      send() { throw new Error("Network access disabled for security"); }
    };

    console.log("CAD Kernel Ready");

    self.postMessage({ type: "READY" });
  } catch (err: any) {
    self.postMessage({ type: "ERROR", error: err.message });
  }
}

self.onmessage = async (event: MessageEvent<WorkerMessage>) => {
  const { type } = event.data;

  if (type === "INIT") {
    await initPyodide();
  } else if (type === "RUN") {
    // Narrowing should allow us to access script if we cast or if TS infers it.
    // Since we destructured type separately, let's grab the full object or cast it.
    // However, simplest way is to just grab it from event.data relying on control flow.
    const { script } = event.data as { type: "RUN"; script: string };
    if (!pyodide) {
      self.postMessage({ type: "ERROR", error: "Pyodide not initialized" });
      return;
    }
    // Run the script
    try {
      // We can expose parameters to python here if needed
      // For now, just run the script
      await pyodide.runPythonAsync(script);

      // Extract the result (expecting 'part' variable)
      // Use structured result format for better error detection
      const result = await pyodide.runPythonAsync(`
import tempfile
import os
import json

def export_cad_result():
    """Export CAD result with structured error handling."""
    # Find the shape to export
    to_export = None
    if 'part' in globals():
        to_export = globals()['part']
    elif 'result' in globals():
        to_export = globals()['result']
    
    if to_export is None:
        return json.dumps({"success": False, "error": "No 'part' or 'result' variable found in script"})
    
    try:
        from build123d import export_stl
        
        with tempfile.NamedTemporaryFile(suffix=".stl", delete=False) as tmp:
            export_stl(to_export, tmp.name)
            tmp.close()
            with open(tmp.name, 'r') as f:
                stl_data = f.read()
            os.unlink(tmp.name)
        
        return json.dumps({"success": True, "stl": stl_data})
    except Exception as e:
        return json.dumps({"success": False, "error": f"Export failed: {str(e)}"})

export_cad_result()
`);

      // Parse structured result
      try {
        const parsed = JSON.parse(result);
        if (parsed.success) {
          self.postMessage({ type: "SUCCESS", mesh: parsed.stl });
        } else {
          self.postMessage({ type: "ERROR", error: parsed.error });
        }
      } catch {
        // Fallback for unexpected result format
        self.postMessage({ type: "ERROR", error: "Unexpected result format from CAD engine" });
      }
    } catch (error: any) {
      self.postMessage({ type: "ERROR", error: error.message });
    }
  }
};
