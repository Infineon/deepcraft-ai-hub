// Web Worker that fetches master.json (no AWS SDK needed).
// The main thread passes the absolute URL of master.json, which is published next to index.html.

interface WorkerResponse {
  success: boolean;
  data?: any;
  error?: string;
}

self.onmessage = async (event: MessageEvent<{ url?: string } | null>) => {
  try {
    const res = await fetch(event.data?.url || '/master.json', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to fetch master.json: HTTP ${res.status}`);
    }

    const text = await res.text();
    let data: any = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error('Invalid JSON in master.json');
    }

    const message: WorkerResponse = { success: true, data };
    postMessage(message);
  } catch (err) {
    const message: WorkerResponse = {
      success: false,
      error: err instanceof Error ? err.message : String(err)
    };
    postMessage(message);
  }
};