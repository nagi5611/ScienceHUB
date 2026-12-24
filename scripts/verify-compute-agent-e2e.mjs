#!/usr/bin/env node
/**
 * Compute Agent Docker E2E（ローカル Hub + docker --network host）
 */

import { execSync } from "node:child_process";
import fs from "node:fs";

const BASE = process.env.SCIENCEHUB_BASE_URL || "http://127.0.0.1:8788";
const ADMIN_USER = process.env.ADMIN_BASIC_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_BASIC_PASSWORD || "compute-e2e-admin-pass";
const IMAGE = process.env.COMPUTE_AGENT_IMAGE || "sciencehub-compute-agent:e2e";
const HEIC = process.env.E2E_HEIC_PATH || "/tmp/e2e-test.heic";

async function main() {
  console.log("1) Pairing...");
  const pairRes = await fetch(`${BASE}/api/compute/pairing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      hostname: "docker-e2e",
      cpu_cores: 2,
      agent_version: "0.1.0",
    }),
  });
  const pair = await pairRes.json();
  if (!pairRes.ok) throw new Error(`pairing failed: ${JSON.stringify(pair)}`);
  console.log("   code:", pair.pairing_code_display);

  console.log("2) Admin approve...");
  const loginRes = await fetch(`${BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: ADMIN_USER, password: ADMIN_PASS }),
  });
  if (!loginRes.ok) throw new Error(`admin login ${loginRes.status}`);
  const cookie = loginRes.headers.getSetCookie?.() ?? [];
  const adminCookie = cookie.map((c) => c.split(";")[0]).join("; ");

  const approveRes = await fetch(`${BASE}/api/admin/compute/nodes/approve`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: adminCookie },
    body: JSON.stringify({
      pairing_code: pair.pairing_code_display,
      display_name: "Docker E2E",
    }),
  });
  const approved = await approveRes.json();
  if (!approveRes.ok) throw new Error(`approve failed: ${JSON.stringify(approved)}`);
  const token = approved.token;
  console.log("   token prefix:", token.slice(0, 12));

  console.log("3) Start Docker agent...");
  const logPath = "/opt/cursor/artifacts/compute-agent-e2e.log";
  execSync(`sudo docker rm -f compute-agent-e2e 2>/dev/null || true`, { stdio: "ignore" });
  execSync(
    [
      "sudo docker run -d --name compute-agent-e2e --network host",
      `-e SCIENCEHUB_BASE_URL=${BASE}`,
      `-e COMPUTE_NODE_TOKEN=${token}`,
      IMAGE,
    ].join(" "),
    { stdio: "inherit" }
  );

  await sleep(5000);
  const logs = execSync("sudo docker logs compute-agent-e2e 2>&1", { encoding: "utf8" });
  fs.writeFileSync(logPath, logs);
  if (!logs.includes("WebSocket connected")) {
    console.error(logs);
    throw new Error("Agent did not connect WebSocket");
  }
  console.log("   WebSocket connected");

  await sleep(2000);
  const capRes = await fetch(`${BASE}/api/health`).catch(() => null);

  console.log("4) User signup + convert...");
  const uname = `compute_e2e_${Date.now()}`;
  const signupRes = await fetch(`${BASE}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: uname,
      email: `${uname}@example.test`,
      password: "TestPass12345!",
      display_name: "Compute E2E",
    }),
  });
  const signupBody = await signupRes.json();
  if (!signupRes.ok) throw new Error(`signup ${signupRes.status} ${JSON.stringify(signupBody)}`);
  const userCookie = (signupRes.headers.getSetCookie?.() ?? [])
    .map((c) => c.split(";")[0])
    .join("; ");

  const heicBytes = fs.readFileSync(HEIC);
  const form = new FormData();
  form.append("file", new Blob([heicBytes]), "test.heic");
  form.append("format", "jpeg");
  form.append("quality", "85");
  form.append("maxEdge", "0");

  const convertRes = await fetch(`${BASE}/api/image-converter/convert`, {
    method: "POST",
    headers: { Cookie: userCookie },
    body: form,
  });

  if (!convertRes.ok) {
    const errText = await convertRes.text();
    throw new Error(`convert ${convertRes.status}: ${errText.slice(0, 500)}`);
  }

  const outBuf = Buffer.from(await convertRes.arrayBuffer());
  fs.writeFileSync("/opt/cursor/artifacts/compute-e2e-output.jpg", outBuf);
  console.log("   output bytes:", outBuf.length);
  console.log("   content-type:", convertRes.headers.get("content-type"));

  if (outBuf.length < 100) {
    throw new Error("output too small");
  }

  console.log("5) Cleanup...");
  execSync("sudo docker rm -f compute-agent-e2e", { stdio: "inherit" });
  console.log("OK — Compute Agent E2E passed");
  void capRes;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

main().catch((err) => {
  console.error("FAIL:", err.message);
  try {
    execSync("sudo docker logs compute-agent-e2e 2>&1 | tail -40", { stdio: "inherit" });
  } catch {
    /* ignore */
  }
  process.exit(1);
});