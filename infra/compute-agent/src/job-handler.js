/**
 * 単一変換ジョブ（入力 GET → 変換 → 出力 PUT）
 */

import sharp from "sharp";
import { auditMetaFromJob, writeConvertAudit } from "./audit-log.js";
import { convertHeifWithSystemVips, isHeifConvertJob } from "./convert-vips.js";
import { assertJobInputBuffer } from "./input-validate.js";
import { runOnWarmConverterSlot } from "./convert-slot-runtime.js";

const BASE_URL = (process.env.SCIENCEHUB_BASE_URL || "").replace(/\/$/, "");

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

export async function convertImage(buffer, job) {
  if (isHeifConvertJob(job, buffer)) {
    return runOnWarmConverterSlot(() => convertHeifWithSystemVips(buffer, job));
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

/**
 * @param {object} job
 * @param {string} token
 * @param {{ onDecodeStart?: () => void }} [hooks]
 */
export async function runConvertJob(job, token, hooks = {}) {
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

  hooks.onDecodeStart?.();

  const audit = auditMetaFromJob(job);
  void writeConvertAudit(audit, "デコード開始").catch(() => {});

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