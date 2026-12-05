// E2E: desktop (1920×1080) + 13" iPad Pro (1032×1376 portrait / 1376×1032 landscape), Chromium + WebKit.
// Run: npm run test:e2e   (builds twice: a dev-content build for the flows, a production build for the review gate)
import { defineConfig, devices } from '@playwright/test';

const IPAD_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'; // iPadOS Safari requests desktop sites
const ipad = (width: number, height: number) => ({
  ...devices['Desktop Safari'],
  viewport: { width, height },
  deviceScaleFactor: 2,
  hasTouch: true,
  userAgent: IPAD_UA,
});

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: 1, // one unexplained failure seen in ~480 runs (not reproducible); a retried pass is reported as 'flaky'
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4174/', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } } },
    { name: 'desktop-webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1920, height: 1080 } } },
    { name: 'ipad-portrait-webkit', use: ipad(1032, 1376) },
    { name: 'ipad-landscape-webkit', use: ipad(1376, 1032) },
  ],
  webServer: [
    {
      // Shows unreviewed content (like `npm run dev`) so flows have something to work with.
      command: 'npx vite build --outDir dist-e2e --emptyOutDir --logLevel warn && npx vite preview --outDir dist-e2e --port 4174 --strictPort --bypass-lock',
      env: { VITE_SHOW_UNREVIEWED: '1' },
      url: 'http://localhost:4174/',
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      // Real production build: proves the review gate hides unreviewed content (CLAUDE.md §6.15).
      command: 'npx vite build --outDir dist-prodcheck --emptyOutDir --logLevel warn && npx vite preview --outDir dist-prodcheck --port 4175 --strictPort --bypass-lock',
      url: 'http://localhost:4175/',
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
});
