/**
 * ScienceHUB Compute Agent — image_convert (libvips / sharp)
 */

import os from "node:os";
import sharp from "sharp";
import WebSocket from "ws";
import { auditMetaFromJob, writeConvertAudit } from "./audit-log.js";
import { convertHeifWithSystemVips, isHeifConvertJob } from "./convert-vips.js";
import { assertJobInputBuffer } from "./input-validate.js";

const AGENT_VERSION = process.env.AGENT_VERSION || "0.1.0";
const BASE_URL = (process.env.SCIENCEHUB_BASE_URL || "").replace(/\/$/, "");
const TOKEN = process.env.COMPUTE_NODE_TOKEN?.trim() || "";
const CPU_CORES = Number(process.env.COMPUTE_CPU_CORES) || os.cpus().length;
const MAX_PARALLEL = Math.max(
  1,
  Math.min(
    256,
    Number(process.env.COMPUTE_MAX_PARALLEL) || CPU_CORES || 16
  )
);

/** @type {Array<{ job: object, token: string, ws: import('ws') }>} */
const jobQueue = [];
let jobsRunning = 0;

if (!BASE_URL) {
  console.error("SCIENCEHUB_BASE_URL is required");
  process.exit(1);
}

function log(...args) {
  console.log(`[compute-agent]`, ...args);
}

async function hubFetch(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  return response;
}

async function runPairingFlow() {
  const hostname = os.hostname();
  const response = await hubFetch("/api/compute/pairing", {
    method: "POST",
    body: {
      hostname,
      cpu_cores: CPU_CORES,
      agent_version: AGENT_VERSION,
      capabilities: ["image_convert"],
    },
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "pairing failed");
  }
  log(`Pairing code: ${data.pairing_code_display}`);
  log(`Request ID: ${data.request_id}`);
  log("管理者画面でコードを承認し、表示されたトークンを COMPUTE_NODE_TOKEN に設定して再起動してください。");

  const requestId = data.request_id;
  const expiresAt = data.expires_at;

  while (Date.now() < expiresAt) {
    await new Promise((r) => setTimeout(r, 3000));
    const statusRes = await hubFetch(`/api/compute/pairing/${encodeURIComponent(requestId)}`);
    const status = await statusRes.json();
    if (status.status === "approved") {
      log("承認されました。トークンを設定してコンテナを再起動してください。");
      return;
    }
    if (status.status === "expired" || status.status === "revoked") {
      throw new Error(`pairing ${status.status}`);
    }
  }
  throw new Error("pairing expired");
}

async function loadAgentConfig(token) {
  const response = await hubFetch("/api/compute/agent/config", { token });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "config failed");
  }
  return data;
}

async function convertImage(buffer, job) {
  if (isHeifConvertJob(job, buffer)) {
    return convertHeifWithSystemVips(buffer, job);
  }

  let pipeline = sharp(buffer, { failOn: "none" });
  const meta = await pipeline.metadata();
  const maxEdge = Number(job.max_edge) || 0;
  if (maxEdge > 0) {
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    if (w > maxEdge || h > maxEdge) {
      pipeline = pipeline.resize(maxEdge, maxEdge, {
        fit: "inside",
        withoutEnlargement: true,
      });
    }
  }

  const format = String(job.format || "jpeg");
  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  if (format === "png") {
    return pipeline.png().toBuffer();
  }
  if (format === "webp") {
    return pipeline.webp({ quality }).toBuffer();
  }
  if (format === "avif") {
    return pipeline.avif({ quality }).toBuffer();
  }
  return pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
}

function pumpJobQueue() {
  while (jobsRunning < MAX_PARALLEL && jobQueue.length > 0) {
    const item = jobQueue.shift();
    if (!item) return;
    jobsRunning += 1;
    void runQueuedJob(item).finally(() => {
      jobsRunning -= 1;
      pumpJobQueue();
    });
  }
}

async function runQueuedJob({ job, token, ws }) {
  const jobId = job.job_id;
  const audit = auditMetaFromJob(job);
  void writeConvertAudit(audit, "変換を試行").catch(() => {});
  log(`job ${jobId} started (${jobsRunning}/${MAX_PARALLEL} slots)`);
  try {
    await handleJob(job, token);
    ws.send(JSON.stringify({ type: "job_done", job_id: jobId, ok: true }));
    await writeConvertAudit(audit, "変換完了");
    log(`job ${jobId} done`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "convert failed";
    ws.send(
      JSON.stringify({
        type: "job_done",
        job_id: jobId,
        ok: false,
        error: message,
      })
    );
    await writeConvertAudit(audit, "変換失敗", message);
    log(`job ${jobId} failed:`, message);
  }
}

async function handleJob(job, token) {
  const needsHubBearer = /\/api\/compute\/agent\//.test(String(job.input_url || ""));
  const relayHeaders = needsHubBearer ? { Authorization: `Bearer ${token}` } : {};
  const inputRes = await fetch(job.input_url, { headers: relayHeaders });
  if (!inputRes.ok) {
    throw new Error(`input download ${inputRes.status}`);
  }
  const inputBuffer = Buffer.from(await inputRes.arrayBuffer());
  const expectedLen = inputRes.headers.get("content-length");
  if (expectedLen) {
    const expected = Number(expectedLen);
    if (Number.isFinite(expected) && expected > 0 && inputBuffer.length !== expected) {
      throw new Error(
        `input size mismatch got=${inputBuffer.length} expected=${expected}`
      );
    }
  }
  assertJobInputBuffer(inputBuffer, job);
  const outputBuffer = await convertImage(inputBuffer, job);
  const putRes = await fetch(job.output_url, {
    method: "PUT",
    body: outputBuffer,
    headers: {
      "Content-Type": "application/octet-stream",
      ...relayHeaders,
    },
  });
  if (!putRes.ok) {
    throw new Error(`output upload ${putRes.status}`);
  }
}

function connectWebSocket(wsUrl, token) {
  const ws = new WebSocket(wsUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });

  ws.on("open", () => {
    log("WebSocket connected");
    setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: "heartbeat" }));
      }
    }, 30_000);
  });

  ws.on("message", async (raw) => {
    let data;
    try {
      data = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (data.type !== "job_assign") return;

    const assignId = data.job_id || "(no-id)";
    log(
      `job_assign received ${assignId} queue=${jobQueue.length + 1} running=${jobsRunning}/${MAX_PARALLEL}`
    );

    jobQueue.push({ job: data, token, ws });
    pumpJobQueue();
  });

  ws.on("close", () => {
    log("WebSocket closed, reconnecting in 5s…");
    setTimeout(() => connectWebSocket(wsUrl, token), 5000);
  });

  ws.on("error", (err) => {
    log("WebSocket error", err.message);
  });
}

async function main() {
  if (!TOKEN) {
    await runPairingFlow();
    process.exit(0);
  }

  const config = await loadAgentConfig(TOKEN);
  log(`Node ${config.display_name} (${config.node_id}), max parallel jobs: ${MAX_PARALLEL}`);
  connectWebSocket(config.ws_url, TOKEN);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});