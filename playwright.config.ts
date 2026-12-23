import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "tests",
  workers: 2,
  reporter: "list",
  testMatch: "*.spec.ts",
  use: {
    baseURL: "http://127.0.0.1:5199",
    channel: process.env.CHROME_CHANNEL || "chrome",
    locale: "en-US",
    viewport: { width: 1360, height: 900 },
    actionTimeout: 5000,
  },
  webServer: {
    url: "http://127.0.0.1:5199",
    command: "pnpm preview --host 127.0.0.1 --port 5199 --strictPort",
  },
})
