// Server-only client for the Higgsfield text-to-image API. Used by
// scripts/generate-image.mjs as a manual content-authoring tool — results
// are reviewed and downloaded locally, then curated into src/lib/images.ts
// the same way Unsplash photos are. Not called at runtime by the app.

const HIGGSFIELD_API_BASE = "https://api.higgsfield.ai";

interface HiggsfieldJob {
  status: string;
  request_id: string;
  status_url: string;
  cancel_url?: string;
}

interface HiggsfieldResult {
  status: "queued" | "processing" | "completed" | "failed" | "nsfw" | "canceled";
  request_id: string;
  images?: { url: string }[];
}

function getAuthHeader(): string {
  const keyId = process.env.HIGGSFIELD_KEY_ID;
  const keySecret = process.env.HIGGSFIELD_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("HIGGSFIELD_KEY_ID and HIGGSFIELD_KEY_SECRET must be set.");
  }
  return `Key ${keyId}:${keySecret}`;
}

export async function generateImage(
  prompt: string,
  options: { pollIntervalMs?: number; timeoutMs?: number } = {}
): Promise<string[]> {
  const { pollIntervalMs = 3000, timeoutMs = 180000 } = options;

  const submitRes = await fetch(`${HIGGSFIELD_API_BASE}/higgsfield-ai/soul/v2/standard`, {
    method: "POST",
    headers: {
      Authorization: getAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!submitRes.ok) {
    throw new Error(`Higgsfield submission failed: ${submitRes.status} ${await submitRes.text()}`);
  }

  const job = (await submitRes.json()) as HiggsfieldJob;
  const startedAt = Date.now();

  while (true) {
    if (Date.now() - startedAt > timeoutMs) {
      throw new Error(`Higgsfield generation timed out for request ${job.request_id}`);
    }

    const statusRes = await fetch(job.status_url, {
      headers: { Authorization: getAuthHeader() },
    });
    if (!statusRes.ok) {
      throw new Error(`Higgsfield status check failed: ${statusRes.status} ${await statusRes.text()}`);
    }

    const result = (await statusRes.json()) as HiggsfieldResult;

    if (result.status === "completed") {
      return (result.images ?? []).map((image) => image.url);
    }
    if (result.status === "failed" || result.status === "nsfw" || result.status === "canceled") {
      throw new Error(`Higgsfield generation ended with status "${result.status}" for request ${job.request_id}`);
    }

    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
  }
}
