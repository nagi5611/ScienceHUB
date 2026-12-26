/**
 * 常駐変換スロット（fork 子プロセス）— ジョブごとに Node を起動しない
 */

import { warmConverterSlot } from "./convert-slot-runtime.js";
import { runConvertJob } from "./job-handler.js";

const slotIndex = process.env.COMPUTE_SLOT_INDEX ?? "?";

function msSinceHub(job) {
  const hub = job.requested_at;
  if (!hub) return null;
  const t = Date.parse(hub);
  if (!Number.isFinite(t)) return null;
  return Date.now() - t;
}

async function boot() {
  await warmConverterSlot();
  process.send?.({ type: "ready", slot: slotIndex });
}

boot().catch((err) => {
  console.error(`[convert-slot ${slotIndex}] boot failed`, err);
  process.exit(1);
});

process.on("message", (msg) => {
  if (!msg || msg.type !== "run") return;
  void handleRun(msg);
});

async function handleRun(msg) {
  const job = msg.job;
  const token = msg.token;
  const jobId = job?.job_id ?? "(no-id)";
  const hubMs = msSinceHub(job);

  try {
    await runConvertJob(job, token, {
      inputStagingPath: msg.inputStagingPath,
      onDecodeStart: () => {
        const decodeMs = msSinceHub(job);
        process.send?.({
          type: "decode_start",
          job_id: jobId,
          hub_to_decode_ms: decodeMs,
          slot: slotIndex,
        });
        if (decodeMs != null) {
          console.log(
            `[convert-slot ${slotIndex}] decode_start job=${jobId} hub_to_decode_ms=${decodeMs}`
          );
        }
      },
    });
    process.send?.({ type: "result", job_id: jobId, ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "convert failed";
    process.send?.({ type: "result", job_id: jobId, ok: false, error: message });
  }
}