/**
 * 変換ジョブ（入力は事前取得可 → 変換 → 出力 PUT）
 */

import sharp from "sharp";
import { auditMetaFromJob, writeConvertAudit } from "./audit-log.js";
import { convertHeifBuffer } from "./convert-heic.js";
import { isHeifConvertJob } from "./heic-detect.js";
import { readFile } from "node:fs/promises";
import { downloadJobInput } from "./job-input.js";
import { runOnWarmConverterSlot } from "./convert-slot-runtime.js";

export async function convertImage(buffer, job) {
  if (isHeifConvertJob(job, buffer)) {
    return runOnWarmConverterSlot(() => convertHeifBuffer(buffer, job));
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
 * @param {{ inputStagingPath?: string, onDecodeStart?: () => void }} [opts]
 */
export async function runConvertJob(job, token, opts = {}) {
  const needsHubBearer = /\/api\/compute\/agent\//.test(String(job.input_url || ""));
  const relayHeaders = needsHubBearer ? { Authorization: `Bearer ${token}` } : {};

  const inputBuffer = opts.inputStagingPath
    ? await readFile(opts.inputStagingPath)
    : await downloadJobInput(job, token);

  opts.onDecodeStart?.();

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