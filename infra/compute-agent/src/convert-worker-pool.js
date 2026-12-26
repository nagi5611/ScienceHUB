/**
 * MAX_PARALLEL 本の常駐 fork ワーカー。起動時に vips/heif を温め、ジョブは即スロットへ。
 */

import { fork } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SLOT_ENTRY = join(__dirname, "convert-slot-worker.js");

export class ConvertWorkerPool {
  /** @param {number} size */
  constructor(size) {
    this.size = size;
    /** @type {import('child_process').ChildProcess[]} */
    this.slots = [];
    /** @type {import('child_process').ChildProcess[]} */
    this.idle = [];
    /** @type {Array<{ job: object, token: string, inputStagingPath?: string, resolve: () => void, reject: (e: Error) => void, onDecodeStart?: (p: object) => void }>} */
    this.waiting = [];
    this.started = false;
  }

  async start() {
    if (this.started) return;
    const readyPromises = [];
    for (let i = 0; i < this.size; i += 1) {
      const child = fork(SLOT_ENTRY, [], {
        env: {
          ...process.env,
          COMPUTE_SLOT_INDEX: String(i),
        },
        stdio: ["pipe", "inherit", "inherit", "ipc"],
      });
      const ready = new Promise((resolve, reject) => {
        const onMsg = (msg) => {
          if (msg?.type === "ready") {
            child.off("message", onMsg);
            resolve();
          }
        };
        child.on("message", onMsg);
        child.on("error", reject);
        child.on("exit", (code) => {
          if (code !== 0) {
            reject(new Error(`convert slot ${i} exited ${code}`));
          }
        });
      });
      this.attachSlotListeners(child);
      this.slots.push(child);
      this.idle.push(child);
      readyPromises.push(ready);
    }
    await Promise.all(readyPromises);
    this.started = true;
    console.log(
      `[compute-agent] convert worker pool ready (${this.size} persistent slots)`
    );
  }

  /** @param {import('child_process').ChildProcess} child */
  attachSlotListeners(child) {
    child.on("message", (msg) => {
      if (msg?.type === "decode_start") {
        const active = child.__activeJob;
        active?.onDecodeStart?.(msg);
      }
      if (msg?.type === "result") {
        const active = child.__activeJob;
        child.__activeJob = null;
        this.idle.push(child);
        if (active) {
          if (msg.ok) active.resolve();
          else active.reject(new Error(msg.error || "convert failed"));
        }
        this.pump();
      }
    });
  }

  pump() {
    while (this.idle.length > 0 && this.waiting.length > 0) {
      const child = this.idle.pop();
      const item = this.waiting.shift();
      if (!child || !item) return;

      child.__activeJob = item;
      child.send({
        type: "run",
        job: item.job,
        token: item.token,
        inputStagingPath: item.inputStagingPath,
      });
    }
  }

  /**
   * @param {object} job
   * @param {string} token
   * @param {{ onDecodeStart?: (p: object) => void }} [hooks]
   */
  runJob(job, token, hooks = {}) {
    return new Promise((resolve, reject) => {
      this.waiting.push({
        job,
        token,
        inputStagingPath: hooks.inputStagingPath,
        resolve,
        reject,
        onDecodeStart: hooks.onDecodeStart,
      });
      this.pump();
    });
  }
}