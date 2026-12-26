/**
 * HEIC/HEIF — npm heic-convert（libheif-js / WebAssembly）+ sharp リサイズ・二次エンコード
 */

import { createRequire } from "node:module";
import sharp from "sharp";
import { assertJobInputBuffer } from "./input-validate.js";
import { tryVipsHeicJpegThumbnail } from "./vips-heic-thumb.js";

const require = createRequire(import.meta.url);
const heicConvert = require("heic-convert");

let decodeWarm = false;

/** スロット起動時: WASM デコーダを一度デコードして温める */
export async function warmHeicDecoder(sampleBuffer) {
  if (decodeWarm || !sampleBuffer?.length) return;
  await heicConvert({
    buffer: sampleBuffer,
    format: "JPEG",
    quality: 0.5,
  });
  decodeWarm = true;
}

/**
 * @param {Buffer} buffer
 * @param {{ format?: string, quality?: number, max_edge?: number, input_ext?: string }} job
 * @returns {Promise<Buffer>}
 */
export async function convertHeifBuffer(buffer, job) {
  assertJobInputBuffer(buffer, job);

  const format = String(job.format || "jpeg");
  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  const maxEdge = Number(job.max_edge) || 0;
  const q01 = quality / 100;

  if (format === "png" && maxEdge === 0) {
    const out = await heicConvert({ buffer, format: "PNG" });
    return Buffer.from(out);
  }

  if (format === "jpeg" && maxEdge > 0) {
    try {
      const fast = await tryVipsHeicJpegThumbnail(buffer, job);
      if (fast) return fast;
    } catch {
      /* heic-convert へ */
    }
  }

  if (format === "jpeg" && maxEdge === 0) {
    const out = await heicConvert({ buffer, format: "JPEG", quality: q01 });
    return Buffer.from(out);
  }

  const jpegOut = await heicConvert({ buffer, format: "JPEG", quality: q01 });
  let pipeline = sharp(Buffer.from(jpegOut), { failOn: "none" });

  if (maxEdge > 0) {
    pipeline = pipeline.resize(maxEdge, maxEdge, {
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  if (format === "jpeg") {
    return pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  }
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