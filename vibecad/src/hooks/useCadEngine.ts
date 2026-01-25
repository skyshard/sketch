import { useCallback, useEffect, useRef, useState } from 'react';
import type { STLString, WorkerMessage, WorkerResponse } from '../workers/cad.worker';

export function useCadEngine() {
  const workerRef = useRef<Worker | null>(null);
  const [status, setStatus] = useState<string>('Initializing...');
  const [error, setError] = useState<string | null>(null);
  const [mesh, setMesh] = useState<STLString | null>(null);

  useEffect(() => {
    // Create the worker
    const worker = new Worker(new URL('../workers/cad.worker.ts', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;

    // Set up message handler
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const { type } = event.data;
      if (type === 'READY') {
        setStatus('Ready');
      } else if (type === 'ERROR') {
        if ('error' in event.data) {
           setError(event.data.error);
           setStatus('Error');
        }
      } else if (type === 'SUCCESS') {
        setStatus('Idle');
        console.log('CAD operation successful');
        if ('mesh' in event.data) {
           setMesh(event.data.mesh);
        }
      }
    };

    // Initialize the engine
    worker.postMessage({ type: 'INIT' });

    return () => {
      worker.terminate();
    };
  }, []);

  const runScript = useCallback((script: string) => {
    if (workerRef.current) {
        setStatus('Running...');
        setError(null); // Clear previous errors
        workerRef.current.postMessage({ type: 'RUN', script, params: {} } as WorkerMessage);
    }
  }, []);

  return { status, error, mesh, runScript };
}
