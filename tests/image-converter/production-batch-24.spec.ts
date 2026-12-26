/**
 * 本番 24 枚 HEIC バッチ E2E + 区間計測
 * npx playwright test --config playwright.production-icv.config.ts
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const HEIC_DIR = process.env.HEIC_DIR || "/opt/cursor/artifacts/heic-24";
const COUNT = Number(process.env.BATCH_COUNT || 24);
const REPORT_PATH =
  process.env.ICV_TIMING_REPORT ||
  "/opt/cursor/artifacts/production-batch-24-timing.json";

function listHeicFiles(): string[] {
  return fs
    .readdirSync(HEIC_DIR)
    .filter((n) => /\.heic$/i.test(n))
    .sort()
    .slice(0, COUNT)
    .map((n) => path.join(HEIC_DIR, n));
}

test.describe("本番 HEIC バッチ", () => {
  test("24枚アップロード→変換完了（区間タイムスタンプ）", async ({
    page,
    context,
    request,
  }) => {
    test.setTimeout(180_000);

    const files = listHeicFiles();
    test.skip(files.length < COUNT, `need ${COUNT} HEIC under ${HEIC_DIR}`);

    const uname = `pw24_${Date.now()}`;
    const signup = await request.post("/api/auth/signup", {
      data: {
        username: uname,
        email: `${uname}@example.test`,
        password: "TestPass12345!",
        display_name: "PW24 HEIC",
      },
    });
    expect(signup.ok()).toBeTruthy();
    const { cookies } = await request.storageState();
    await context.addCookies(cookies);

    const wallStart = Date.now();

    await page.goto("/apps/image-converter/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#drop-zone", { timeout: 30_000 });

    await page.locator("#file-input").setInputFiles(files);
    await page.waitForSelector(".icv-file", { timeout: 60_000 });
    await expect(page.locator(".icv-file")).toHaveCount(COUNT);

    const afterFiles = Date.now();

    await page.locator("#format-select").selectOption("jpeg");
    await page.locator("#max-edge").fill("1600");

    const beforeClick = Date.now();
    await page.locator("#convert-btn").click();

    await expect(page.locator("#status")).toContainText(/完了/, { timeout: 150_000 });
    await expect(page.locator(".icv-file-state--done")).toHaveCount(COUNT, {
      timeout: 30_000,
    });

    const wallEnd = Date.now();

    const timings = await page.evaluate(() => {
      const t = globalThis.__icvLastBatchTimings;
      return t ? JSON.parse(JSON.stringify(t)) : null;
    });

    expect(timings).toBeTruthy();

    const s = timings!.segments as Record<string, number>;
    const marks = timings!.marks as Record<string, number>;

    const report = {
      at: new Date().toISOString(),
      count: COUNT,
      maxEdge: 1600,
      wallClockMs: wallEnd - wallStart,
      playwright: {
        pageToFilesReadyMs: afterFiles - wallStart,
        filesReadyToConvertClickMs: beforeClick - afterFiles,
        convertClickToDoneMs: wallEnd - beforeClick,
      },
      client: {
        segment1_fileSelectToUploadStartMs: s.fileSelectToUploadStartMs,
        segment2_uploadMs: s.uploadMs,
        segment3_convertStartAckMs: s.convertStartAckMs,
        segment4_agentAndQueueMs: s.agentAndQueueMs,
        segment5_statusPollMs: s.statusPollMs,
        segment5_statusPollCount: s.statusPollCount,
        segment6_downloadMs: s.downloadMs,
        segment6_displayDoneMs: s.displayDoneMs,
        totalClientMs: s.totalClientMs,
        serverDispatchMs: s.serverPhaseMs,
        marks,
      },
      goalUnder30sWall: wallEnd - wallStart < 30_000,
      goalUnder30sClient: (s.totalClientMs ?? 0) < 30_000,
    };

    fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
    fs.writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report, null, 2));

    expect(report.client.segment2_uploadMs).toBeLessThan(60_000);
  });
});