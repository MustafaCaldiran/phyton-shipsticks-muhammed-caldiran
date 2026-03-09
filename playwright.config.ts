import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./debug-tests",
  fullyParallel: false,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "https://app.staging.shipsticks.com",
    trace: "on",
    headless: true,
    viewport: { width: 1280, height: 800 },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
