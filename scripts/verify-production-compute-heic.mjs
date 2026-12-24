#!/usr/bin/env node
/**
 * 本番 HEIC サーバー変換のスモーク（Compute 経路の成否・エラー文言）
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = (process.env.SCIENCEHUB_BASE_URL || "https://s.mmh-virtual.jp").replace(/\/$/, "");
const HEIC =
  process.env.E2E_HEIC_PATH ||
  path.join(__dirname, "../tests/image-converter/fixtures/sample.heic");
const OUT = "/opt/cursor/artifacts/production-heic-convert.jpg";
const REPORT = "/opt/cursor/artifacts/production-heic-convert-report.json";

async function main() {
  const report = { base: BASE, at: new Date().toISOString(), steps: {} };

  const heicBytes = fs.readFileSync(HEIC);
  report.steps.heicBytes = heicBytes.length;

  const uname = `heic_smoke_${Date.now()}`;
  const signupRes = await fetch(`${BASE}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: uname,
      email: `${uname}@example.test`,
      password: "TestPass12345!",
      display_name: "HEIC Smoke",
    }),
  });
  const signupBody = await signupRes.json().catch(() => ({}));
  report.steps.signup = { status: signupRes.status, body: signupBody };
  if (!signupRes.ok) {
    throw new Error(`signup failed: ${signupRes.status} ${JSON.stringify(signupBody)}`);
  }
  const userCookie = (signupRes.headers.getSetCookie?.() ?? [])
    .map((c) => c.split(";")[0])
    .join("; ");

  const form = new FormData();
  form.append("file", new Blob([heicBytes]), "sample.heic");
  form.append("format", "jpeg");
  form.append("quality", "85");
  form.append("maxEdge", "1600");

  const t0 = Date.now();
  const convertRes = await fetch(`${BASE}/api/image-converter/convert`, {
    method: "POST",
    headers: { Cookie: userCookie },
    body: form,
  });
  const elapsedMs = Date.now() - t0;
  const contentType = convertRes.headers.get("content-type") || "";
  report.steps.convert = {
    status: convertRes.status,
    elapsedMs,
    contentType,
  };

  if (!convertRes.ok) {
    const errText = await convertRes.text();
    report.steps.convert.errorBody = errText.slice(0, 2000);
    fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
    throw new Error(`convert ${convertRes.status}: ${errText.slice(0, 300)}`);
  }

  const outBuf = Buffer.from(await convertRes.arrayBuffer());
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, outBuf);
  report.steps.convert.outputBytes = outBuf.length;

  // バッチ staging のみ
  const batchForm = new FormData();
  batchForm.append("file", new Blob([heicBytes]), "sample-batch.heic");
  batchForm.append("format", "jpeg");
  batchForm.append("quality", "85");
  batchForm.append("maxEdge", "1600");
  const batchRes = await fetch(`${BASE}/api/image-converter/convert-batch`, {
    method: "POST",
    headers: { Cookie: userCookie },
    body: batchForm,
  });
  const batchJson = await batchRes.json().catch(() => ({}));
  report.steps.convertBatchIngest = { status: batchRes.status, body: batchJson };

  if (batchRes.ok && batchJson.batchId != null) {
    const itemRes = await fetch(`${BASE}/api/image-converter/convert-batch-item`, {
      method: "POST",
      headers: { Cookie: userCookie, "Content-Type": "application/json" },
      body: JSON.stringify({
        batchId: batchJson.batchId,
        index: 0,
        format: "jpeg",
        quality: 85,
        maxEdge: 1600,
      }),
    });
    report.steps.convertBatchItem = {
      status: itemRes.status,
      contentType: itemRes.headers.get("content-type"),
      bytes: itemRes.ok ? (await itemRes.arrayBuffer()).byteLength : await itemRes.text(),
    };
    await fetch(`${BASE}/api/image-converter/convert-batch-discard`, {
      method: "POST",
      headers: { Cookie: userCookie, "Content-Type": "application/json" },
      body: JSON.stringify({ batchId: batchJson.batchId }),
    }).catch(() => {});
  }

  report.ok = true;
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => {
  console.error("FAIL:", err.message);
  process.exit(1);
});