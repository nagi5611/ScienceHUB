/**
 * システム libvips + libheif（HEVC）— HEIC 変換の高速経路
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
    VIPS_CONCURRENCY: process.env.VIPS_CONCURRENCY || "1",
    OMP_NUM_THREADS: process.env.OMP_NUM_THREADS || "1",
    LIBHEIF_PLUGIN_PATH:
      process.env.LIBHEIF_PLUGIN_PATH ||
      "/usr/lib/x86_64-linux-gnu/libheif/plugins",
  };
}

async function runVips(args) {
  await execFileAsync("vips", args, {
    env: vipsEnv(),
    maxBuffer: 128 * 1024 * 1024,
  });
}

/**
 * @param {Buffer} buffer
 * @param {{ format?: string, quality?: number, max_edge?: number, input_ext?: string }} job
 * @returns {Promise<Buffer | null>}
 */
export async function tryVipsHeicExport(buffer, job) {
  const format = String(job.format || "jpeg").toLowerCase();
  const quality = Math.min(100, Math.max(40, Number(job.quality) || 85));
  const maxEdge = Number(job.max_edge) || 0;
  const ext =
    String(job.input_ext || "heic")
      .toLowerCase()
      .replace(/^\./, "") || "heic";
  const id = randomBytes(8).toString("hex");
  const inp = join(tmpdir(), `shcn-vx-${id}.${ext}`);
  const temps = [inp];

  await writeFile(inp, buffer);
  try {
    if (format === "jpeg" && maxEdge > 0) {
      const out = join(tmpdir(), `shcn-vx-${id}.jpg`);
      temps.push(out);
      try {
        await runVips([
          "thumbnail",
          inp,
          out,
          String(maxEdge),
          "--size",
          "down",
          `[Q=${quality},strip]`,
        ]);
      } catch {
        const thumb = join(tmpdir(), `shcn-vx-${id}-thumb.jpg`);
        temps.push(thumb);
        await runVips([
          "thumbnail",
          inp,
          thumb,
          String(maxEdge),
          "--size",
          "down",
        ]);
        await runVips(["jpegsave", thumb, out, "--Q", String(quality), "--strip"]);
      }
      return readFile(out);
    }

    if (format === "jpeg" && maxEdge === 0) {
      const out = join(tmpdir(), `shcn-vx-${id}.jpg`);
      temps.push(out);
      try {
        await runVips(["jpegsave", inp, out, "--Q", String(quality), "--strip"]);
        return readFile(out);
      } catch {
        await runVips(["copy", inp, out]);
        return readFile(out);
      }
    }

    if (format === "png") {
      const edge = maxEdge > 0 ? maxEdge : 4096;
      const out = join(tmpdir(), `shcn-vx-${id}.png`);
      temps.push(out);
      if (maxEdge > 0) {
        await runVips([
          "thumbnail",
          inp,
          out,
          String(edge),
          "--size",
          "down",
          "[compression=6,strip]",
        ]);
      } else {
        await runVips(["copy", inp, out]);
      }
      return readFile(out);
    }

    if (format === "webp" && maxEdge > 0) {
      const thumb = join(tmpdir(), `shcn-vx-${id}-t.jpg`);
      const out = join(tmpdir(), `shcn-vx-${id}.webp`);
      temps.push(thumb, out);
      await runVips([
        "thumbnail",
        inp,
        thumb,
        String(maxEdge),
        "--size",
        "down",
        `[Q=${quality},strip]`,
      ]);
      await runVips(["webpsave", thumb, out, "--Q", String(quality)]);
      return readFile(out);
    }

    return null;
  } catch {
    return null;
  } finally {
    await Promise.all(temps.map((p) => unlink(p).catch(() => {})));
  }
}

/** @deprecated use tryVipsHeicExport */
export async function tryVipsHeicJpegThumbnail(buffer, job) {
  return tryVipsHeicExport(buffer, { ...job, format: "jpeg" });
}