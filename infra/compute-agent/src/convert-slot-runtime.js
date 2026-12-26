/**
 * 常駐スロット: sharp + heic-convert WASM をプロセス寿命で温める
 */

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";
import { warmHeicDecoder } from "./convert-heic.js";

const execFileAsync = promisify(execFile);

const __dirname = dirname(fileURLToPath(import.meta.url));

let slotWarmed = false;

/** @param {import('node:child_process').ChildProcess} [child] — optional for logging */
export async function warmConverterSlot() {
  if (slotWarmed) return;
  sharp.cache({ memory: 128, files: 16, items: 256 });
  sharp.concurrency(2);

  await execFileAsync("vips", ["--version"], { maxBuffer: 1024 * 1024 }).catch(
    () => {}
  );

  const warmupPath =
    process.env.COMPUTE_WARMUP_HEIC_PATH ||
    join(__dirname, "assets", "warmup.heic");
  try {
    const buffer = await readFile(warmupPath);
    await warmHeicDecoder(buffer);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(
      `[convert-slot] warmup HEIC skip (${warmupPath}): ${message.slice(0, 120)}`
    );
  }

  slotWarmed = true;
  console.log("[convert-slot] converter slot warm (heic-convert)");
}

/** @template T @param {() => Promise<T>} fn */
export async function runOnWarmConverterSlot(fn) {
  if (!slotWarmed) {
    await warmConverterSlot();
  }
  return fn();
}