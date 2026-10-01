#!/usr/bin/env node
// Generates an image from a text prompt via the Higgsfield API and saves it
// locally for review — this is a manual content-authoring tool, not something
// the app calls at runtime. Review the result before wiring it into
// src/lib/images.ts, the same way Unsplash photos are curated there.
//
// Usage:
//   node --env-file=.env.local scripts/generate-image.mjs "<prompt>" [output-name]
//
// Requires HIGGSFIELD_KEY_ID and HIGGSFIELD_KEY_SECRET in .env.local.

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const HIGGSFIELD_API_BASE = "https://api.higgsfield.ai";
const OUTPUT_DIR = path.join(process.cwd(), "generated-images");

function getAuthHeader() {
  const keyId = process.env.HIGGSFIELD_KEY_ID;
  const keySecret = process.env.HIGGSFIELD_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error(
      "Missing HIGGSFIELD_KEY_ID / HIGGSFIELD_KEY_SECRET. Add them to .env.local and run with --env-file=.env.local."
    );
  }
  return `Key ${keyId}:${keySecret}`;
}

async function submitJob(prompt) {
  const res = await fetch(`${HIGGSFIELD_API_BASE}/higgsfield-ai/soul/v2/standard`, {
    method: "POST",
    headers: {
      Authorization: getAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) {
    throw new Error(`Submission failed: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

async function pollForResult(statusUrl, { pollIntervalMs = 3000, timeoutMs = 180000 } = {}) {
  const startedAt = Date.now();
  while (true) {
    if (Date.now() - startedAt > timeoutMs) {
      throw new Error("Timed out waiting for Higgsfield to finish generating.");
    }
    const res = await fetch(statusUrl, { headers: { Authorization: getAuthHeader() } });
    if (!res.ok) {
      throw new Error(`Status check failed: ${res.status} ${await res.text()}`);
    }
    const result = await res.json();
    if (result.status === "completed") return result;
    if (["failed", "nsfw", "canceled"].includes(result.status)) {
      throw new Error(`Generation ended with status "${result.status}".`);
    }
    console.log(`  ...status: ${result.status}, waiting`);
    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
  }
}

async function main() {
  const [, , prompt, outputName] = process.argv;
  if (!prompt) {
    console.error('Usage: node --env-file=.env.local scripts/generate-image.mjs "<prompt>" [output-name]');
    process.exit(1);
  }

  console.log(`Submitting prompt: "${prompt}"`);
  const job = await submitJob(prompt);
  console.log(`Queued (request_id: ${job.request_id}), polling for result...`);

  const result = await pollForResult(job.status_url);
  const images = result.images ?? [];
  if (images.length === 0) {
    throw new Error("Generation completed but returned no images.");
  }

  await mkdir(OUTPUT_DIR, { recursive: true });

  for (const [index, image] of images.entries()) {
    const res = await fetch(image.url);
    if (!res.ok) throw new Error(`Failed to download generated image: ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    const baseName = outputName || job.request_id;
    const fileName = images.length > 1 ? `${baseName}-${index}.png` : `${baseName}.png`;
    const filePath = path.join(OUTPUT_DIR, fileName);
    await writeFile(filePath, buffer);
    console.log(`Saved: ${filePath}`);
    console.log(`Original URL: ${image.url}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
