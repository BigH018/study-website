// Progress sync end-to-end (CLAUDE.md §6.17). Two browser contexts act as two devices signed in to
// the same Google account, against the Firebase emulators (see playwright.sync.config.ts).
import { expect, test, type Browser, type Page } from '@playwright/test';

const STORAGE_KEY = 'cst-study-progress';
// Playwright's WebKit on Windows (curl network stack) sometimes drops a POST to the emulator
// ("rewinding of the data stream failed"); Firestore then retries with backoff. Real Safari doesn't,
// but give syncs generous time so the suite isn't flaky.
const SYNC_TIMEOUT = 45_000;

const attempt = (at: string, correct = true) => ({ at, chosen: correct ? 1 : 2, correct, confidence: 'sure', mode: 'practice' });

function seed(questions: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  return JSON.stringify({ version: 1, questions, flashcards: {}, cloze: {}, match: {}, cases: {}, mocks: [], sessions: {}, studyLog: {}, reports: [], settings: {}, ...extra });
}

/** A fresh "device": its own browser context, with optional progress and the test account to sign in as. */
async function device(browser: Browser, account: string, progress?: string): Promise<Page> {
  const ctx = await browser.newContext();
  await ctx.addInitScript(
    ([key, acct, data]) => {
      if (sessionStorage.getItem('seeded')) return; // only on first load, not on reloads
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('cst-test-account', acct);
      if (data) localStorage.setItem(key, data);
    },
    [STORAGE_KEY, account, progress ?? ''] as const,
  );
  const page = await ctx.newPage();
  await page.goto('#/settings');
  return page;
}

async function signIn(page: Page) {
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('Up to date')).toBeVisible({ timeout: SYNC_TIMEOUT });
}

const localQuestions = (page: Page) =>
  page.evaluate((key) => Object.keys(JSON.parse(localStorage.getItem(key) ?? '{}').questions ?? {}).sort(), STORAGE_KEY);

const localProgress = (page: Page) => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), STORAGE_KEY);

test('two devices merge their progress and stay in sync live', async ({ browser }) => {
  const acct = `merge-${Date.now()}@example.com`;
  const pc = await device(browser, acct, seed({ 'MIC-Q-0001': { attempts: [attempt('2026-12-05T09:00:00.000Z')], seen: 1, sr: { box: 2, due: '2026-12-06' } } }));
  await signIn(pc);
  await expect(pc.getByText('Test Student')).toBeVisible();
  await expect(pc.getByRole('link', { name: /Progress sync: Synced/ })).toBeVisible();

  // The iPad already has different local progress: signing in merges both, nothing is lost.
  const ipad = await device(browser, acct, seed({
    'MIC-Q-0001': { attempts: [attempt('2026-12-05T10:00:00.000Z', false)], seen: 1, sr: { box: 1, due: '2026-12-05' } },
    'MIC-Q-0002': { attempts: [attempt('2026-12-05T10:05:00.000Z')], seen: 1, sr: { box: 2, due: '2026-12-06' } },
  }));
  await signIn(ipad);
  expect(await localQuestions(ipad)).toEqual(['MIC-Q-0001', 'MIC-Q-0002']);
  const merged = await localProgress(ipad);
  expect(merged.questions['MIC-Q-0001'].attempts).toHaveLength(2); // both devices' answers kept

  // The PC receives the iPad's data live, without reloading.
  await expect.poll(() => localQuestions(pc), { timeout: SYNC_TIMEOUT }).toEqual(['MIC-Q-0001', 'MIC-Q-0002']);

  // A real study action on the PC (changing a setting) reaches the iPad via "Sync now".
  await pc.getByRole('radio', { name: /Full 4 hours/ }).check();
  await pc.getByRole('button', { name: 'Sync now' }).click();
  await expect.poll(async () => (await localProgress(ipad)).settings.mockTimer, { timeout: SYNC_TIMEOUT }).toBe('full');

  // Sessions are device-local: never uploaded.
  expect(Object.keys((await localProgress(ipad)).sessions ?? {})).toEqual([]);
});

test('a reset on one device clears the other device too', async ({ browser }) => {
  const acct = `reset-${Date.now()}@example.com`;
  const q = { 'MIC-Q-0003': { attempts: [attempt('2026-12-05T08:00:00.000Z')], seen: 1, sr: { box: 2, due: '2026-12-06' } } };
  const a = await device(browser, acct, seed(q));
  await signIn(a);
  const b = await device(browser, acct);
  await signIn(b);
  expect(await localQuestions(b)).toEqual(['MIC-Q-0003']);

  await a.getByRole('button', { name: 'Reset…' }).click();
  await a.getByLabel('Type RESET to confirm').fill('RESET');
  await a.getByRole('button', { name: 'Reset', exact: true }).click();
  await a.getByRole('button', { name: 'Sync now' }).click();
  await expect.poll(() => localQuestions(b), { timeout: SYNC_TIMEOUT }).toEqual([]);
  // …and B's old copy does not bring the data back to A.
  await b.getByRole('button', { name: 'Sync now' }).click();
  await expect(b.getByText('Up to date')).toBeVisible({ timeout: SYNC_TIMEOUT });
  expect(await localQuestions(a)).toEqual([]);
});

test('signing out keeps progress on the device; accounts are separate', async ({ browser }) => {
  const acct = `solo-${Date.now()}@example.com`;
  const a = await device(browser, acct, seed({ 'MIC-Q-0004': { attempts: [attempt('2026-12-05T08:00:00.000Z')], seen: 1 } }));
  await signIn(a);
  await a.getByRole('button', { name: 'Sign out' }).click();
  await expect(a.getByRole('button', { name: 'Sign in with Google' })).toBeVisible();
  expect(await localQuestions(a)).toEqual(['MIC-Q-0004']);
  await expect(a.getByRole('link', { name: /Progress sync/ })).toHaveCount(0);

  // A different account sees none of it.
  const other = await device(browser, `other-${Date.now()}@example.com`);
  await signIn(other);
  expect(await localQuestions(other)).toEqual([]);
});

test('a saved sign-in is restored after reload', async ({ browser }) => {
  const acct = `reload-${Date.now()}@example.com`;
  const a = await device(browser, acct);
  await signIn(a);
  await a.goto('#/');
  await a.reload();
  await expect(a.getByRole('link', { name: /Progress sync: Synced/ })).toBeVisible({ timeout: SYNC_TIMEOUT });
});
