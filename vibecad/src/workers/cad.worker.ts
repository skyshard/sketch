/* eslint-disable @typescript-eslint/no-explicit-any */
import { loadPyodide } from "pyodide";

// Define the shape of messages we send TO the worker
export type WorkerMessage =
  | { type: "INIT" }
  | { type: "RUN"; script: string; params: Record<string, any> };

// Define the shape of messages we receive FROM the worker
export type WorkerResponse =
  | { type: "READY" }
  | { type: "SUCCESS"; mesh: any } // We'll refine 'mesh' type later
  | { type: "ERROR"; error: string };

let pyodide: any = null;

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
      const stl = await pyodide.runPythonAsync(`
import tempfile
import os

# Helper to find a shape to export
to_export = None
if 'part' in globals():
    to_export = part
elif 'result' in globals():
    to_export = result

output_stl = ""
if to_export:
    try:
        # Check if export_stl exists (it should in build123d)
        from build123d import export_stl
        
        # Use a temporary file since stringIO might not be supported by the C++ binding directly
        # or it might be safer to use FS
        with tempfile.NamedTemporaryFile(suffix=".stl", delete=False) as tmp:
            export_stl(to_export, tmp.name)
            tmp.close()
            with open(tmp.name, 'r') as f:
                output_stl = f.read()
            os.unlink(tmp.name)
    except Exception as e:
        output_stl = f"Error exporting STL: {str(e)}"

output_stl
`);

      if (stl && !stl.startsWith("Error")) {
        self.postMessage({ type: "SUCCESS", mesh: stl }); // 'mesh' is now the STL string
      } else {
        self.postMessage({
          type: "ERROR",
          error: stl || "No 'part' or 'result' variable found in script.",
        });
      }
    } catch (error: any) {
      self.postMessage({ type: "ERROR", error: error.message });
    }
  }
};
