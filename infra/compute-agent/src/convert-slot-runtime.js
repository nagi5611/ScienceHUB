/**
 * 常駐スロット用: libvips/heif バイナリと sharp をプロセス寿命で温める
 */

import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const __dirname = dirname(fileURLToPath(import.meta.url));

let slotWarmed = false;

function vipsEnv() {
  return {
    ...process.env,
    LIBHEIF_PLUGIN_PATH:
      process.env.LIBHEIF_PLUGIN_PATH ||
      "/usr/lib/x86_64-linux-gnu/libheif/plugins",
  };
}

async function execWarm(command, args) {
  await execFileAsync(command, args, {
    env: vipsEnv(),
    maxBuffer: 8 * 1024 * 1024,
  });
}

/** スロット起動時に 1 回だけ呼ぶ（子プロセス内） */
export async function warmConverterSlot() {
  if (slotWarmed) return;
  sharp.cache({ memory: 64, files: 8, items: 128 });
  sharp.concurrency(1);

  await Promise.all([
    execWarm("vips", ["--version"]),
    execWarm("heif-convert", ["--help"]).catch(() =>
      execWarm("heif-convert", ["-h"])
    ),
  ]);

  if (process.env.COMPUTE_WARMUP_FULL_HEIC === "1") {
    const warmupPath =
      process.env.COMPUTE_WARMUP_HEIC_PATH ||
      join(__dirname, "assets", "warmup.heic");
    try {
      const buffer = await readFile(warmupPath);
      const { convertHeifWithSystemVips } = await import("./convert-vips.js");
      await convertHeifWithSystemVips(buffer, {
        format: "jpeg",
        quality: 75,
        max_edge: 400,
        input_ext: "heic",
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(
        `[convert-slot] warmup HEIC skip (${warmupPath}): ${message.slice(0, 120)}`
      );
    }
  }

  slotWarmed = true;
  console.log("[convert-slot] converter slot warm");
}

/** @template T @param {() => Promise<T>} fn */
export async function runOnWarmConverterSlot(fn) {
  if (!slotWarmed) {
    await warmConverterSlot();
  }
  return fn();
}