/**
 * ジョブ入力バイナリの簡易検証
 */

import { looksLikeHeifBuffer, isHeifConvertJob } from "./convert-vips.js";

/** @param {Buffer} buffer */
function headHex(buffer, n = 16) {
  return buffer.subarray(0, Math.min(n, buffer.length)).toString("hex");
}

/**
 * @param {Buffer} buffer
 * @param {{ input_ext?: string, source_filename?: string }} job
 */
export function assertJobInputBuffer(buffer, job) {
  if (!buffer?.length) {
    throw new Error("input empty (0 bytes)");
  }

  if (isHeifConvertJob(job, buffer)) {
    if (!looksLikeHeifBuffer(buffer)) {
      throw new Error(
        `input not HEIF (size=${buffer.length} head=${headHex(buffer)}); expected ftyp heic/hevc`
      );
    }
    return;
  }

  if (buffer.length < 4) {
    throw new Error(`input too small (size=${buffer.length} head=${headHex(buffer)})`);
  }
}