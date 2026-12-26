/**
 * iPhone HEIC/HEIF — heif-convert / システム libvips（sharp 同梱 libheif は HEVC 非対応）
 */

import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { readFile, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";
import { assertJobInputBuffer } from "./input-validate.js";

const execFileAsync = promisify(execFile);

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

function vipsEnv() {
  return {
    ...process.env,
    LIBHEIF_PLUGIN_PATH:
      process.env.LIBHEIF_PLUGIN_PATH ||
      "/usr/lib/x86_64-linux-gnu/libheif/plugins",
  };
}

async function runVips(args) {
  await execFileAsync("vips", args, {
    env: vipsEnv(),
    maxBuffer: 64 * 1024 * 1024,
  });
}

async function runHeifConvert(inp, outJpeg, quality) {
  await execFileAsync(
    "heif-convert",
    ["-q", String(quality), inp, outJpeg],
    { env: vipsEnv(), maxBuffer: 64 * 1024 * 1024 }
  );
}

async function cleanup(paths) {
  await Promise.all(paths.map((p) => unlink(p).catch(() => {})));
}

/**
 * @param {Buffer} buffer
 * @param {{ format?: string, quality?: number, max_edge?: number, input_ext?: string }} job
 * @returns {Promise<Buffer>}
 */
export async function convertHeifWithSystemVips(buffer, job) {
  assertJobInputBuffer(buffer, job);

  const id = randomBytes(8).toString("hex");
  const ext =
    String(job.input_ext || "heic")
      .toLowerCase()
      .replace(/^\./, "") || "heic";
  const format = String(job.format || "jpeg");
  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  const maxEdge = Number(job.max_edge) || 0;

  const inp = join(tmpdir(), `shcn-${id}.${ext}`);
  const workJpeg = join(tmpdir(), `shcn-${id}-work.jpg`);
  const outPath = join(tmpdir(), `shcn-${id}-out`);

  await writeFile(inp, buffer);
  const temps = [inp, workJpeg];

  try {
    let jpegSource = workJpeg;

    if (maxEdge > 0 && format === "jpeg") {
      const thumbJpeg = join(tmpdir(), `shcn-${id}-thumb-direct.jpg`);
      temps.push(thumbJpeg);
      try {
        await runVips(["thumbnail", inp, thumbJpeg, String(maxEdge), "--size", "down"]);
        const finalJpeg = join(tmpdir(), `shcn-${id}-final.jpg`);
        temps.push(finalJpeg);
        await runVips(["jpegsave", thumbJpeg, finalJpeg, "--Q", String(quality), "--strip"]);
        return readFile(finalJpeg);
      } catch {
        /* heif-convert フルデコードへフォールバック */
      }
    }

    try {
      await runHeifConvert(inp, workJpeg, quality);
      if (maxEdge > 0) {
        const thumb = join(tmpdir(), `shcn-${id}-thumb.jpg`);
        temps.push(thumb);
        await runVips(["thumbnail", workJpeg, thumb, String(maxEdge), "--size", "down"]);
        jpegSource = thumb;
      }
    } catch (heifErr) {
      const detail =
        heifErr instanceof Error
          ? heifErr.message
          : String(heifErr ?? "heif-convert failed");
      throw new Error(`heif-convert failed: ${detail}`);
    }

    if (format === "jpeg") {
      if (jpegSource !== workJpeg) {
        return readFile(jpegSource);
      }
      return readFile(workJpeg);
    }

    let pipeline = sharp(await readFile(jpegSource), { failOn: "none" });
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
  } finally {
    await cleanup(temps);
  }
}