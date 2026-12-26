/**
 * 本番 27 枚 HEIC — 変換ボタンから全完了まで
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const HEIC_DIR = process.env.HEIC_DIR || "/opt/cursor/artifacts/heic-24";
const COUNT = Number(process.env.BATCH_COUNT || 27);
const REPORT_PATH =
  process.env.ICV_TIMING_REPORT ||
  "/opt/cursor/artifacts/production-batch-27-timing.json";

function listHeicFiles(): string[] {
  return fs
    .readdirSync(HEIC_DIR)
    .filter((n) => /\.heic$/i.test(n))
    .sort()
    .slice(0, COUNT)
    .map((n) => path.join(HEIC_DIR, n));
}

test.describe("本番 HEIC 27 バッチ", () => {
  test("27枚: 変換クリック→全完了", async ({ page, context, request }) => {
    test.setTimeout(240_000);

    const files = listHeicFiles();
    test.skip(files.length < COUNT, `need ${COUNT} HEIC under ${HEIC_DIR}`);

    const uname = `pw27_${Date.now()}`;
    const signup = await request.post("/api/auth/signup", {
      data: {
        username: uname,
        email: `${uname}@example.test`,
        password: "TestPass12345!",
        display_name: "PW27 HEIC",
      },
    });
    expect(signup.ok()).toBeTruthy();
    const { cookies } = await request.storageState();
    await context.addCookies(cookies);

    await page.goto("/apps/image-converter/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#drop-zone", { timeout: 30_000 });
    await page.locator("#file-input").setInputFiles(files);
    await page.waitForSelector(".icv-file", { timeout: 120_000 });
    await expect(page.locator(".icv-file")).toHaveCount(COUNT);

    await page.locator("#format-select").selectOption("jpeg");
    await page.locator("#max-edge").fill("1600");

    const clickAt = Date.now();
    await page.evaluate(() => {
      globalThis.__icvConvertClickAt = performance.now();
    });
    await page.locator("#convert-btn").click();

    await expect(page.locator(".icv-file-state--done")).toHaveCount(COUNT, {
      timeout: 180_000,
    });
    const doneAt = Date.now();

    const timings = await page.evaluate(() => {
      const t = globalThis.__icvLastBatchTimings;
      return t ? JSON.parse(JSON.stringify(t)) : null;
    });
    expect(timings).toBeTruthy();

    const s = timings!.segments as Record<string, number>;
    const report = {
      at: new Date().toISOString(),
      count: COUNT,
      format: "jpeg",
      maxEdge: 1600,
      convertClickToAllDoneMs: doneAt - clickAt,
      client: {
        uploadMs: s.uploadMs,
        convertStartAckMs: s.convertStartAckMs,
        agentAndQueueMs: s.agentAndQueueMs,
        statusPollMs: s.statusPollMs,
        statusPollCount: s.statusPollCount,
        downloadMs: s.downloadMs,
        totalClientMs: s.totalClientMs,
        firstProgressMs: s.firstProgressMs,
      },
      goalUnder30sClickToDone: doneAt - clickAt < 30_000,
      goalUnder30sClient: (s.totalClientMs ?? 0) < 30_000,
    };

    fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
    fs.writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report, null, 2));
  });
});