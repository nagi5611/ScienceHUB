import { defineConfig, devices } from "@playwright/test";

const BASE_URL = process.env.SCIENCEHUB_BASE_URL ?? "https://s.mmh-virtual.jp";

export default defineConfig({
  testDir: "tests/image-converter",
  testMatch: ["production-batch-24.spec.ts"],
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  timeout: 180_000,
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
  },
});