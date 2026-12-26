/**
 * ScienceHUB Compute Agent — image_convert (heic-convert + sharp)
 */

import os from "node:os";
import { randomBytes } from "node:crypto";
import { writeFile, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import WebSocket from "ws";
import { auditMetaFromJob, writeConvertAudit } from "./audit-log.js";
import { ConvertWorkerPool } from "./convert-worker-pool.js";
import { downloadJobInput } from "./job-input.js";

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
const MAX_DOWNLOAD_INFLIGHT = Math.max(
  MAX_PARALLEL,
  Math.min(
    64,
    Number(process.env.COMPUTE_MAX_DOWNLOAD_INFLIGHT) || MAX_PARALLEL + 11
  )
);

/** @type {Array<{ job: object, token: string, ws: import('ws') }>} */
const pendingJobs = [];
let downloadInflight = 0;
/** @type {ConvertWorkerPool | null} */
let convertPool = null;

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

function pumpDownloadQueue() {
  while (downloadInflight < MAX_DOWNLOAD_INFLIGHT && pendingJobs.length > 0) {
    const item = pendingJobs.shift();
    if (!item) return;
    downloadInflight += 1;
    void runJobPipeline(item).finally(() => {
      downloadInflight -= 1;
      pumpDownloadQueue();
    });
  }
}

async function runJobPipeline({ job, token, ws }) {
  const jobId = job.job_id;
  const audit = auditMetaFromJob(job);
  void writeConvertAudit(audit, "変換を試行").catch(() => {});
  const t0 = Date.now();
  /** @type {string | undefined} */
  let stagingPath;
  try {
    if (!convertPool) throw new Error("convert pool not ready");
    const inputBuffer = await downloadJobInput(job, token);
    const downloadMs = Date.now() - t0;
    const ext = String(job.input_ext || "heic").replace(/^\./, "") || "heic";
    stagingPath = join(
      tmpdir(),
      `shcn-in-${jobId}-${randomBytes(4).toString("hex")}.${ext}`
    );
    await writeFile(stagingPath, inputBuffer);
    log(`job ${jobId} input_ready download_ms=${downloadMs} staged=${stagingPath}`);
    await convertPool.runJob(job, token, {
      inputStagingPath: stagingPath,
      onDecodeStart: (payload) => {
        if (payload.hub_to_decode_ms != null) {
          log(
            `job ${jobId} decode_start hub_to_decode_ms=${payload.hub_to_decode_ms} slot=${payload.slot}`
          );
        }
      },
    });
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
  } finally {
    if (stagingPath) {
      void unlink(stagingPath).catch(() => {});
    }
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
      `job_assign received ${assignId} pending=${pendingJobs.length + 1} download_inflight=${downloadInflight}/${MAX_DOWNLOAD_INFLIGHT}`
    );

    pendingJobs.push({ job: data, token, ws });
    pumpDownloadQueue();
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
  log(
    `Node ${config.display_name} (${config.node_id}), convert slots: ${MAX_PARALLEL}, download inflight max: ${MAX_DOWNLOAD_INFLIGHT}`
  );
  convertPool = new ConvertWorkerPool(MAX_PARALLEL);
  await convertPool.start();
  connectWebSocket(config.ws_url, TOKEN);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});