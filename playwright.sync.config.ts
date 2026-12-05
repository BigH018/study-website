// Sync E2E (CLAUDE.md §6.17): two browser contexts = two devices, against the Firebase Auth + Firestore
// emulators (project "demo-cst-study": a demo project never touches the real Firebase project).
// Run: npm run test:sync   (needs Java 11+ for the emulators; see CLAUDE.md §8)
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e-sync',
  timeout: 180_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4176/', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    // WebKit = iPad Safari's engine (CompressionStream, IndexedDB auth persistence).
    { name: 'ipad-webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1376, height: 1032 }, hasTouch: true } },
  ],
  webServer: {
    command: 'npx vite build --outDir dist-sync --emptyOutDir --logLevel warn && npx vite preview --outDir dist-sync --port 4176 --strictPort',
    env: {
      VITE_FIREBASE_EMULATOR: '1',
      VITE_FIREBASE_API_KEY: 'demo-key',
      VITE_FIREBASE_AUTH_DOMAIN: 'demo-cst-study.firebaseapp.com',
      VITE_FIREBASE_PROJECT_ID: 'demo-cst-study',
      VITE_FIREBASE_APP_ID: 'demo-app',
    },
    url: 'http://localhost:4176/',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
