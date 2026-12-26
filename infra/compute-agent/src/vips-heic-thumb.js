/**
 * JPEG + maxEdge: システム vips thumbnail（HEIC 直読み）— WASM フルデコードより高速
 */

import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { readFile, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

function vipsEnv() {
  return {
    ...process.env,
    LIBHEIF_PLUGIN_PATH:
      process.env.LIBHEIF_PLUGIN_PATH ||
      "/usr/lib/x86_64-linux-gnu/libheif/plugins",
  };
}

/**
 * @param {Buffer} buffer
 * @param {{ quality?: number, max_edge?: number, input_ext?: string }} job
 */
export async function tryVipsHeicJpegThumbnail(buffer, job) {
  const maxEdge = Number(job.max_edge) || 0;
  if (maxEdge <= 0) return null;

  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  const ext =
    String(job.input_ext || "heic")
      .toLowerCase()
      .replace(/^\./, "") || "heic";
  const id = randomBytes(8).toString("hex");
  const inp = join(tmpdir(), `shcn-vt-${id}.${ext}`);
  const thumbJpeg = join(tmpdir(), `shcn-vt-${id}-thumb.jpg`);
  const finalJpeg = join(tmpdir(), `shcn-vt-${id}-final.jpg`);

  await writeFile(inp, buffer);
  try {
    await execFileAsync(
      "vips",
      ["thumbnail", inp, thumbJpeg, String(maxEdge), "--size", "down"],
      { env: vipsEnv(), maxBuffer: 64 * 1024 * 1024 }
    );
    await execFileAsync(
      "vips",
      ["jpegsave", thumbJpeg, finalJpeg, "--Q", String(quality), "--strip"],
      { env: vipsEnv(), maxBuffer: 64 * 1024 * 1024 }
    );
    return readFile(finalJpeg);
  } finally {
    await Promise.all([inp, thumbJpeg, finalJpeg].map((p) => unlink(p).catch(() => {})));
  }
}