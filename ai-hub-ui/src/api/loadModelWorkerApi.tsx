import { assetUrl } from '../utils/assetUrl';

export const loadModelDataWithWorker = (): Promise<Record<string, any>> => {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('../workers/modelWorker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (e) => {
      const { success, data, error } = e.data;
      worker.terminate();
      if (success) {
        resolve(data);
      } else {
        reject(new Error(error));
      }
    };

    worker.onerror = (e) => {
      worker.terminate();
      reject(new Error(e.message));
    };

    // The worker lives in static/js/, so give it the absolute URL of master.json (published next
    // to index.html) instead of letting it resolve a relative path against its own location.
    worker.postMessage({ url: assetUrl('master.json') });
  });
};
