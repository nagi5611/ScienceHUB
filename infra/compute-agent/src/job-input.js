/**
 * Hub から入力バイナリを取得
 */

import { assertJobInputBuffer } from "./input-validate.js";

/**
 * @param {object} job
 * @param {string} token
 * @returns {Promise<Buffer>}
 */
export async function downloadJobInput(job, token) {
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
  return inputBuffer;
}