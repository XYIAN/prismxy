import { defineConfig } from '@playwright/test';

const PORT = 3100;

// Run against a production build (`npm run build` first). The browser time zone is deliberately
// not UTC, so a page prerendered on a UTC build machine that formats dates in the viewer's time
// zone shows up as a hydration error.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    timezoneId: 'America/Los_Angeles',
    locale: 'en-US',
  },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
