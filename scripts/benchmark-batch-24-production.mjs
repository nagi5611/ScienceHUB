#!/usr/bin/env node
/**
 * 本番 24 枚 HEIC バッチ変換ベンチマーク
 */

import fs from "node:fs";
import path from "node:path";

const BASE = (process.env.SCIENCEHUB_BASE_URL || "https://s.mmh-virtual.jp").replace(/\/$/, "");
const HEIC_DIR =
  process.env.HEIC_DIR || "/opt/cursor/artifacts/heic-24";
const COUNT = Number(process.env.BATCH_COUNT || 24);
const REPORT = "/opt/cursor/artifacts/benchmark-batch-24-report.json";

function listHeicFiles(dir) {
  return fs
    .readdirSync(dir)
    .filter((n) => /\.heic$/i.test(n))
    .sort()
    .slice(0, COUNT)
    .map((name) => path.join(dir, name));
}

async function main() {
  const files = listHeicFiles(HEIC_DIR);
  if (files.length < COUNT) {
    throw new Error(`need ${COUNT} heic files, got ${files.length}`);
  }

  const report = {
    base: BASE,
    count: files.length,
    at: new Date().toISOString(),
    timings: {},
  };

  const uname = `batch24_${Date.now()}`;
  const signupRes = await fetch(`${BASE}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: uname,
      email: `${uname}@example.test`,
      password: "TestPass12345!",
      display_name: "Batch24 Bench",
    }),
  });
  if (!signupRes.ok) throw new Error(`signup ${signupRes.status}`);
  const cookie = (signupRes.headers.getSetCookie?.() ?? [])
    .map((c) => c.split(";")[0])
    .join("; ");

  const form = new FormData();
  for (const filePath of files) {
    const buf = fs.readFileSync(filePath);
    form.append("file", new Blob([buf]), path.basename(filePath));
  }
  form.append("format", "jpeg");
  form.append("quality", "85");
  form.append("maxEdge", "1600");

  const t0 = Date.now();
  const ingestRes = await fetch(`${BASE}/api/image-converter/convert-batch`, {
    method: "POST",
    headers: { Cookie: cookie },
    body: form,
  });
  report.timings.ingestMs = Date.now() - t0;
  if (!ingestRes.ok) throw new Error(`ingest ${ingestRes.status} ${await ingestRes.text()}`);
  const ingest = await ingestRes.json();
  const batchId = ingest.batchId;

  const t1 = Date.now();
  const startRes = await fetch(`${BASE}/api/image-converter/convert-batch-start`, {
    method: "POST",
    headers: { Cookie: cookie, "Content-Type": "application/json" },
    body: JSON.stringify({ batchId, format: "jpeg", quality: 85, maxEdge: 1600 }),
  });
  if (!startRes.ok) throw new Error(`start ${startRes.status} ${await startRes.text()}`);
  report.timings.startMs = Date.now() - t1;

  const convertStart = Date.now();
  const indices = files.map((_, i) => i);
  let done = 0;
  let errors = 0;
  let totalBytes = 0;

  await Promise.all(
    indices.map(async (index) => {
      for (let i = 0; i < 800; i += 1) {
        const res = await fetch(`${BASE}/api/image-converter/convert-batch-item`, {
          method: "POST",
          headers: { Cookie: cookie, "Content-Type": "application/json" },
          body: JSON.stringify({ batchId, index, format: "jpeg", quality: 85, maxEdge: 1600 }),
        });
        if (res.status === 202) {
          await new Promise((r) => setTimeout(r, 100));
          continue;
        }
        if (!res.ok) {
          errors += 1;
          return;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        totalBytes += buf.length;
        done += 1;
        return;
      }
      errors += 1;
    })
  );

  report.timings.convertWallMs = Date.now() - convertStart;
  report.timings.totalWallMs = Date.now() - t0;
  report.results = { done, errors, totalBytes, batchId };
  report.goalUnder60s = report.timings.convertWallMs < 60_000;

  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});