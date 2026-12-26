/** HEIC/HEIF 検出（拡張子 + ftyp） */

const HEIF_EXT = new Set(["heic", "heif", "hif"]);

/** @param {Buffer} buffer */
export function looksLikeHeifBuffer(buffer) {
  if (!buffer || buffer.length < 12) return false;
  if (buffer.subarray(4, 8).toString("ascii") !== "ftyp") return false;
  const brand = buffer.subarray(8, 12).toString("ascii").toLowerCase();
  return (
    brand.startsWith("heic") ||
    brand.startsWith("heim") ||
    brand.startsWith("hevc") ||
    brand.startsWith("mif1") ||
    brand.startsWith("msf1")
  );
}

/** @param {{ input_ext?: string }} job @param {Buffer} [buffer] */
export function isHeifConvertJob(job, buffer) {
  const ext = String(job.input_ext || "")
    .toLowerCase()
    .replace(/^\./, "");
  if (HEIF_EXT.has(ext)) return true;
  return Boolean(buffer && looksLikeHeifBuffer(buffer));
}