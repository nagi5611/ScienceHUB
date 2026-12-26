/**
 * 本番 24 枚 HEIC バッチ E2E（モックなし）
 * SCIENCEHUB_BASE_URL=https://s.mmh-virtual.jp npx playwright test tests/image-converter/production-batch-24.spec.ts
 */

import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const HEIC_DIR = process.env.HEIC_DIR || "/opt/cursor/artifacts/heic-24";
const COUNT = Number(process.env.BATCH_COUNT || 24);

function listHeicFiles(): string[] {
  return fs
    .readdirSync(HEIC_DIR)
    .filter((n) => /\.heic$/i.test(n))
    .sort()
    .slice(0, COUNT)
    .map((n) => path.join(HEIC_DIR, n));
}

test.describe("本番 HEIC バッチ", () => {
  test("24枚アップロード→変換完了", async ({ page, context, request }) => {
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

    await page.goto("/apps/image-converter/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#app-main:not([hidden])", { timeout: 30_000 }).catch(() => undefined);
    await page.waitForSelector("#drop-zone", { timeout: 30_000 });

    await page.locator("#file-input").setInputFiles(files);
    await page.waitForSelector(".icv-file", { timeout: 60_000 });
    await expect(page.locator(".icv-file")).toHaveCount(COUNT);

    await page.locator("#format-select").selectOption("jpeg");
    await page.locator("#convert-btn").click();

    await page.locator("#convert-overlay").waitFor({ state: "hidden", timeout: 150_000 });
    await expect(page.locator("#status")).toContainText(/完了/, { timeout: 15_000 });
    await expect(page.locator(".icv-file-state--done")).toHaveCount(COUNT, { timeout: 15_000 });
  });
});