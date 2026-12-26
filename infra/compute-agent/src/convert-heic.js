/**
 * HEIC: システム vips（優先）→ npm heic-convert（WASM / libheif-js）フォールバック
 */

import { createRequire } from "node:module";
import sharp from "sharp";
import { assertJobInputBuffer } from "./input-validate.js";
import { tryVipsHeicExport } from "./vips-heic-thumb.js";

const require = createRequire(import.meta.url);
const heicConvert = require("heic-convert");

let decodeWarm = false;

/** @param {Buffer} sampleBuffer */
export async function warmHeicDecoder(sampleBuffer) {
  if (decodeWarm || !sampleBuffer?.length) return;
  try {
    await tryVipsHeicExport(sampleBuffer, {
      format: "jpeg",
      quality: 75,
      max_edge: 400,
      input_ext: "heic",
    });
  } catch {
    await heicConvert({
      buffer: sampleBuffer,
      format: "JPEG",
      quality: 0.5,
    });
  }
  decodeWarm = true;
}

/**
 * @param {Buffer} buffer
 * @param {{ format?: string, quality?: number, max_edge?: number, input_ext?: string }} job
 * @param {{ onPhase?: (phase: string, ms: number) => void }} [profile]
 */
export async function convertHeifBuffer(buffer, job, profile) {
  assertJobInputBuffer(buffer, job);
  const t0 = Date.now();

  const vipsOut = await tryVipsHeicExport(buffer, job);
  if (vipsOut) {
    profile?.onPhase?.("vips", Date.now() - t0);
    return vipsOut;
  }

  const format = String(job.format || "jpeg");
  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  const maxEdge = Number(job.max_edge) || 0;
  const q01 = quality / 100;
  const tDec = Date.now();

  if (format === "png" && maxEdge === 0) {
    const out = await heicConvert({ buffer, format: "PNG" });
    profile?.onPhase?.("wasm_decode_encode", Date.now() - tDec);
    return Buffer.from(out);
  }

  const jpegOut = await heicConvert({
    buffer,
    format: "JPEG",
    quality: q01,
  });
  profile?.onPhase?.("wasm_decode", Date.now() - tDec);

  let pipeline = sharp(Buffer.from(jpegOut), { failOn: "none" });
  if (maxEdge > 0) {
    pipeline = pipeline.resize(maxEdge, maxEdge, {
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  const tEnc = Date.now();
  let result;
  if (format === "jpeg") {
    result = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  } else if (format === "png") {
    result = await pipeline.png().toBuffer();
  } else if (format === "webp") {
    result = await pipeline.webp({ quality }).toBuffer();
  } else if (format === "avif") {
    result = await pipeline.avif({ quality }).toBuffer();
  } else {
    result = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  }
  profile?.onPhase?.("sharp_encode", Date.now() - tEnc);
  return result;
}