import { defineConfig, devices } from '@playwright/test';

/**
 * E2E runs against a PRODUCTION build (`next build` + `next start`).
 *
 * Port 3100 (override with E2E_PORT) rather than 3000 so a `npm run dev`
 * server left running on 3000 is never silently reused — that would test the
 * dev build instead of the production build.
 */
const PORT = Number(process.env['E2E_PORT'] ?? 3100);
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 0,
  // Every page renders a WebGL scene; without a GPU (headless/CI) Chromium does
  // that in software, so many parallel browsers starve each other's timers.
  workers: process.env['CI'] ? 1 : 2,
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Viewport-sensitive suites only; interaction suites run on desktop.
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
      testMatch: /(responsive|accessibility|checkout)\.spec\.ts/,
    },
    {
      // devices['iPad Pro'] does not exist (it silently fell back to a 1280×720
      // desktop). iPad Pro 11 defaults to WebKit, which is not installed, so it
      // is emulated on Chromium.
      name: 'Tablet Chrome',
      use: { ...devices['iPad Pro 11'], browserName: 'chromium' },
      testMatch: /(responsive|accessibility|checkout)\.spec\.ts/,
    },
  ],
  webServer: {
    // `preview` is `next start`, which honours PORT (default 3000).
    command: 'npm run build && npm run preview',
    env: { PORT: String(PORT) },
    url: baseURL,
    reuseExistingServer: !process.env['CI'],
    timeout: 300_000,
  },
});
