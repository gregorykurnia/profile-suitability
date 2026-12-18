import { defineConfig } from "@playwright/test";

// The data checks alone (authored scores, insights, development plans): no server, a few seconds.
// npx playwright test -c playwright.data.config.ts
export default defineConfig({
  testDir: "./tests",
  testMatch: "report-data.spec.ts",
  workers: 1,
  reporter: "list",
});
