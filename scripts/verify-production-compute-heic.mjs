#!/usr/bin/env node
/**
 * 本番 HEIC サーバー変換のスモーク（Compute 経路の成否・エラー文言）
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = (process.env.SCIENCEHUB_BASE_URL || "https://s.mmh-virtual.jp").replace(/\/$/, "");
const DEFAULT_HEIC = path.join(__dirname, "../tests/image-converter/fixtures/sample.heic");
const HEIC = process.env.E2E_HEIC_PATH || DEFAULT_HEIC;
const USE_FIXTURE_HEIC = !process.env.E2E_HEIC_PATH;
const OUT = "/opt/cursor/artifacts/production-heic-convert.jpg";
const REPORT = "/opt/cursor/artifacts/production-heic-convert-report.json";
const GW_SECRET = process.env.COMPUTE_GATEWAY_SECRET || "cf-sync-20251225-compute-gw-secret";

async function probeGatewayCapacity() {
  const response = await fetch("https://compute-gateway.harumacci94.workers.dev/internal/capacity", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Compute-Gateway-Secret": GW_SECRET,
    },
    body: JSON.stringify({ capability: "image_convert" }),
  });
  const body = await response.json().catch(() => ({}));
  return { status: response.status, body };
}

async function main() {
  const report = { base: BASE, at: new Date().toISOString(), steps: {} };

  report.steps.gatewayCapacity = await probeGatewayCapacity();

  const heicBytes = fs.readFileSync(HEIC);
  report.steps.heicPath = HEIC;
  report.steps.heicBytes = heicBytes.length;
  if (USE_FIXTURE_HEIC && heicBytes.length < 1000) {
    throw new Error(
      "fixture sample.heic はダミーです。E2E_HEIC_PATH に実 HEIC（例: iPhone の IMG_7932.HEIC）を指定してください"
    );
  }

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
  const uploadName = path.basename(HEIC);
  form.append("file", new Blob([heicBytes]), uploadName);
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
    report.steps.gatewayCapacityAfterFail = await probeGatewayCapacity();
    fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
    throw new Error(`convert ${convertRes.status}: ${errText.slice(0, 300)}`);
  }

  const outBuf = Buffer.from(await convertRes.arrayBuffer());
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, outBuf);
  report.steps.convert.outputBytes = outBuf.length;

  report.ok = true;
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => {
  console.error("FAIL:", err.message);
  process.exit(1);
});