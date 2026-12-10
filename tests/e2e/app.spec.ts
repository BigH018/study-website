// End-to-end checks on the two target devices (CLAUDE.md §1): desktop 1920×1080 and 13" iPad Pro
// (1032×1376 portrait, 1376×1032 landscape), in Chromium and WebKit. Run: npm run test:e2e
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PROD = 'http://localhost:4175/';
const ROUTES = ['/', '/practice', '/review', '/plan', '/flashcards', '/explain', '/cases', '/cases/CASE-001', '/cloze', '/match', '/mock', '/results', '/notes', '/notes/micro', '/settings', '/printables', '/real-mocks'];

const isTouch = (t: TestInfo) => t.project.name.startsWith('ipad');
const isDesktop = (t: TestInfo) => t.project.name.startsWith('desktop');
/** Wide = two-column layouts expected (desktop + iPad landscape). */
const isWide = (t: TestInfo) => !t.project.name.includes('portrait');

type Progress = {
  questions: Record<string, { attempts: { confidence: string | null }[]; flagged?: boolean }>;
  flashcards: Record<string, { box: number; lastRating?: string }>;
  match: Record<string, { bestScore: number }>;
  mocks: unknown[];
  sessions: Record<string, unknown>;
};
const progress = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('cst-study-progress') || 'null')) as Promise<Progress>;
const press = async (l: Locator, t: TestInfo) => (isTouch(t) ? l.tap() : l.click());

async function startPractice(page: Page, t: TestInfo, cat = 'micro') {
  await page.goto(`/#/practice?cat=${cat}`);
  await press(page.getByRole('button', { name: /^Start \d+ question/ }), t);
  await expect(page.locator('article ol button').first()).toBeVisible();
}

/** Drag with synthetic pointer events (pointerType 'touch' or 'pen'), one frame per step, like a real finger/Pencil. */
async function pointerDrag(page: Page, from: Locator, to: { x: number; y: number }, pointerType: 'touch' | 'pen') {
  const box = (await from.boundingBox())!;
  const sx = box.x + box.width / 2;
  const sy = box.y + box.height / 2;
  const fire = (type: string, x: number, y: number, target: 'el' | 'doc') =>
    page.evaluate(
      ({ type, x, y, pointerType, target, sel }) => {
        const el = target === 'el' ? document.elementFromPoint(sel.x, sel.y)! : document;
        const ev = new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, pointerId: 11, pointerType, isPrimary: true, clientX: x, clientY: y, button: 0, buttons: type === 'pointerup' ? 0 : 1 });
        el.dispatchEvent(ev);
      },
      { type, x, y, pointerType, target, sel: { x: sx, y: sy } },
    );
  await fire('pointerdown', sx, sy, 'el');
  const steps = 12;
  for (let i = 1; i <= steps; i++) {
    await fire('pointermove', sx + ((to.x - sx) * i) / steps, sy + ((to.y - sy) * i) / steps, 'el');
    await page.waitForTimeout(20);
  }
  await fire('pointerup', to.x, to.y, 'el');
  await page.waitForTimeout(50);
}

test.describe('layout', () => {
  test('every page fits the screen without sideways scrolling', async ({ page }) => {
    for (const r of ROUTES) {
      await page.goto(`/#${r}`);
      await expect(page.getByText('Loading…')).toHaveCount(0);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `overflow on ${r}`).toBe(false);
    }
  });

  test('sidebar navigation is shown (desktop and iPad)', async ({ page }) => {
    await page.goto('/#/');
    await expect(page.locator('aside nav[aria-label="Main"]')).toBeVisible();
    await expect(page.locator('nav.fixed[aria-label="Main"]')).toBeHidden(); // legacy phone tab bar
  });

  test('question uses two columns when wide, one column in iPad portrait', async ({ page }, t) => {
    await startPractice(page, t);
    const opt = (await page.locator('article ol').boundingBox())!;
    const side = (await page.locator('article aside').boundingBox())!;
    if (isWide(t)) expect(side.x).toBeGreaterThan(opt.x + opt.width - 5);
    else expect(side.y).toBeGreaterThan(opt.y + opt.height - 5);
  });

  test('branding: site name and logo; dark mode toggles, persists across reload, and Settings can match the device', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/#/');
    await expect(page).toHaveTitle('BigH Study Tool');
    await expect(page.locator('aside').getByText('BigH Study Tool')).toBeVisible();
    await expect(page.locator('aside img[src*="brand/logo"]')).toBeVisible();
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/); // applied before React mounts (index.html script)
    await page.goto('/#/settings');
    await page.getByRole('radio', { name: 'Match device' }).click();
    await expect(html).not.toHaveClass(/dark/); // device is light
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(html).toHaveClass(/dark/); // follows the device live
  });

  test('dashboard coverage banner shows only while some category is coming soon', async ({ page }) => {
    await page.goto('/#/');
    await expect(page.getByText(/^(Live|Coming soon)$/).first()).toBeVisible(); // category cards loaded
    // Badges can briefly read "Coming soon" while content loads, so poll until the page settles.
    await expect.poll(async () => {
      const soon = await page.getByText(/^Coming soon$/).count();
      const banner = await page.getByText('What’s covered so far').count();
      return soon > 0 ? banner > 0 : banner === 0;
    }, { timeout: 10_000 }).toBe(true);
  });
});

test.describe('practice', () => {
  test('answer with confidence is saved and the session resumes after reload', async ({ page }, t) => {
    await startPractice(page, t);
    await press(page.locator('article ol button').first(), t);
    await press(page.getByRole('button', { name: /^Sure/ }), t);
    await expect(page.getByText(/^(Correct|Not quite\. The answer is [A-D])$/)).toBeVisible();
    const p = await progress(page);
    const q = Object.values(p.questions);
    expect(q).toHaveLength(1);
    expect(q[0].attempts[0].confidence).toBe('sure');
    await press(page.getByRole('button', { name: 'Next', exact: true }), t);
    await page.reload();
    await expect(page.getByText('Unfinished practice session')).toBeVisible();
    await press(page.getByRole('button', { name: 'Continue', exact: true }), t);
    await expect(page.getByText(/^2 \/ \d+$/)).toBeVisible();
  });

  test('keyboard: 1–4/A–D pick, S/U/G submit, F flags, Enter next', async ({ page }, t) => {
    test.skip(!isDesktop(t), 'keyboard shortcuts are a desktop feature');
    await startPractice(page, t);
    await expect(page.getByText('or A–D answer')).toBeVisible(); // hint shown on fine-pointer devices
    await page.keyboard.press('2');
    await expect(page.locator('article ol button').nth(1)).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('c');
    await expect(page.locator('article ol button').nth(2)).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('u');
    await expect(page.getByText(/^(Correct|Not quite\. The answer is [A-D])$/)).toBeVisible();
    await page.keyboard.press('f');
    await expect.poll(async () => Object.values((await progress(page)).questions)[0]?.flagged).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page.getByText(/^2 \/ \d+$/)).toBeVisible();
  });

  test('keyboard hints are hidden on the iPad touch screen', async ({ page }, t) => {
    test.skip(!isTouch(t), 'iPad only');
    await startPractice(page, t);
    await expect(page.getByText('or A–D answer')).toBeHidden();
  });
});

test.describe('flashcards', () => {
  test('keyboard: Space flips, 3 = Good', async ({ page }, t) => {
    test.skip(!isDesktop(t), 'desktop only');
    await page.goto('/#/flashcards');
    await page.getByRole('button', { name: /^Study \d+ card/ }).click();
    await page.keyboard.press('Space');
    await expect(page.getByRole('button', { name: 'Again', exact: true })).toBeVisible();
    await page.keyboard.press('3');
    await expect.poll(async () => Object.values((await progress(page)).flashcards)[0]?.lastRating).toBe('good');
  });

  for (const pointerType of ['touch', 'pen'] as const) {
    test(`iPad swipe with ${pointerType}: right = Good, left = Again`, async ({ page }, t) => {
      test.skip(!isTouch(t), 'iPad only');
      await page.goto('/#/flashcards');
      await page.getByRole('button', { name: /^Study \d+ card/ }).tap();
      for (const [dir, rating] of [[1, 'good'], [-1, 'again']] as const) {
        await page.getByRole('button', { name: 'Show answer', exact: true }).last().tap();
        const card = page.getByRole('button', { name: 'Show front' });
        await expect(card).toBeVisible();
        const b = (await card.boundingBox())!;
        await pointerDrag(page, card, { x: b.x + b.width / 2 + dir * 200, y: b.y + b.height / 2 }, pointerType);
        await expect.poll(async () => Object.values((await progress(page)).flashcards).map((f) => f.lastRating)).toContain(rating);
      }
    });
  }
});

test.describe('match & sort', () => {
  const GRAM_POS = ['Staphylococcus aureus', 'Streptococcus pyogenes', 'Clostridium perfringens'];
  const ALL = [...GRAM_POS, 'Escherichia coli', 'Pseudomonas aeruginosa', 'Klebsiella pneumoniae'];
  const bucket = (page: Page, label: string) => page.locator('div').filter({ has: page.getByText(label, { exact: true }) }).last();

  test('tap-to-place works (all devices) and a perfect score is saved', async ({ page }, t) => {
    await page.goto('/#/match');
    await press(page.getByRole('button', { name: /Gram stain/ }), t);
    for (const org of ALL) {
      await press(page.getByRole('button', { name: org, exact: true }), t);
      await press(bucket(page, GRAM_POS.includes(org) ? 'Gram-positive (purple)' : 'Gram-negative (pink)'), t);
    }
    await press(page.getByRole('button', { name: 'Check', exact: true }), t);
    await expect(page.getByText('6 / 6 correct')).toBeVisible();
    await expect.poll(async () => (await progress(page)).match['MIC-M-001']?.bestScore).toBe(100);
  });

  test('drag-and-drop with the mouse (desktop)', async ({ page }, t) => {
    test.skip(!isDesktop(t), 'desktop only');
    await page.goto('/#/match');
    await page.getByRole('button', { name: /Gram stain/ }).click();
    const chip = page.getByRole('button', { name: 'Escherichia coli', exact: true });
    const target = (await bucket(page, 'Gram-negative (pink)').boundingBox())!;
    const from = (await chip.boundingBox())!;
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 15; i++) await page.mouse.move(from.x + ((target.x + target.width / 2 - from.x) * i) / 15, from.y + ((target.y + target.height / 2 - from.y) * i) / 15);
    await page.mouse.up();
    await expect(bucket(page, 'Gram-negative (pink)').getByRole('button', { name: 'Escherichia coli' })).toBeVisible();
  });

  test('drag-and-drop with Apple Pencil / finger (iPad pointer events)', async ({ page }, t) => {
    test.skip(!isTouch(t), 'iPad only');
    await page.goto('/#/match');
    await page.getByRole('button', { name: /Gram stain/ }).tap();
    for (const [org, label, type] of [['Escherichia coli', 'Gram-negative (pink)', 'pen'], ['Staphylococcus aureus', 'Gram-positive (purple)', 'touch']] as const) {
      const chip = page.getByRole('button', { name: org, exact: true });
      const target = (await bucket(page, label).boundingBox())!;
      await pointerDrag(page, chip, { x: target.x + target.width / 2, y: target.y + target.height / 2 }, type);
      await expect(bucket(page, label).getByRole('button', { name: org })).toBeVisible();
    }
  });
});

test.describe('mock exam', () => {
  test('timer survives reload; navigator; submit → results', async ({ page }, t) => {
    await page.goto('/#/mock');
    await press(page.getByRole('button', { name: /^Start \d+-question mock/ }), t);
    await expect(page.locator('aside nav[aria-label="Main"]')).toBeHidden(); // immersive: no sidebar…
    await expect(page.locator('nav.fixed[aria-label="Main"]')).toBeHidden(); // …and no tab bar
    await press(page.locator('article ol button').first(), t);
    const t1 = await page.locator('.font-mono').textContent();
    if (isWide(t)) {
      await expect(page.getByRole('complementary', { name: 'Question navigator' })).toBeVisible();
    } else {
      await expect(page.getByRole('complementary', { name: 'Question navigator' })).toBeHidden();
      await expect(page.getByRole('button', { name: 'Navigator', exact: true })).toBeVisible();
    }
    if (isDesktop(t)) {
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('b');
      await page.keyboard.press('f');
      await expect(page.getByText('2 answered · 1 flagged')).toBeVisible();
    }
    await page.waitForTimeout(2100);
    await page.reload();
    const t2 = await page.locator('.font-mono').textContent();
    expect(t2).not.toBe(t1);
    if (isWide(t)) await press(page.getByRole('complementary', { name: 'Question navigator' }).getByRole('button', { name: 'Submit exam' }), t);
    else {
      await press(page.getByRole('button', { name: 'Navigator', exact: true }), t);
      await press(page.getByRole('dialog').getByRole('button', { name: 'Submit exam' }), t);
    }
    await expect(page.getByRole('dialog', { name: 'Submit your mock exam?' })).toBeVisible();
    await press(page.getByRole('dialog').getByRole('button', { name: 'Submit', exact: true }), t);
    await expect(page).toHaveURL(/#\/results\/mock-/);
    expect((await progress(page)).mocks).toHaveLength(1);
  });
});

test.describe('other modes', () => {
  test('cloze checks a typed answer', async ({ page }, t) => {
    await page.goto('/#/cloze');
    await press(page.getByRole('button', { name: /^Start \d+ item/ }), t);
    await page.getByLabel('Your answer').fill('definitely wrong');
    await page.getByLabel('Your answer').press('Enter');
    await expect(page.getByText(/^Answer:/)).toBeVisible();
  });

  test('case walkthrough resumes after reload', async ({ page }, t) => {
    await page.goto('/#/cases/CASE-001');
    await press(page.getByRole('button', { name: 'Start case' }), t);
    await press(page.locator('article ol button').first(), t);
    await press(page.getByRole('button', { name: 'Check answer' }), t);
    await press(page.getByRole('button', { name: 'Next step' }), t);
    await page.reload();
    await expect(page.getByText('Step 2 / 5')).toBeVisible();
  });
});

test.describe('printables', () => {
  test('lists the PDF workbooks and the links serve real PDFs', async ({ page }) => {
    await page.goto('/#/printables');
    const links = page.getByRole('link', { name: /Open PDF/ });
    await expect(links.first()).toBeVisible();
    const href = await links.first().getAttribute('href');
    expect(href).toMatch(/^pdfs\/cst-[a-z0-9-]+\.pdf$/); // relative, so it works under any repo name
    const res = await page.request.get(new URL(href!, page.url()).href);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });
});

test.describe('real mocks', () => {
  test('lists outside practice exams with an external link and a cited source each', async ({ page }) => {
    await page.goto('/#/real-mocks');
    await expect(page.getByRole('heading', { name: '“Real” Mocks' })).toBeVisible();
    const cards = page.locator('article');
    await expect(cards.first()).toBeVisible();
    const n = await cards.count();
    expect(n).toBeGreaterThanOrEqual(8);
    for (let i = 0; i < n; i++) {
      const card = cards.nth(i);
      const open = card.getByRole('link', { name: /^Open on / });
      expect(await open.getAttribute('href')).toMatch(/^https:\/\//);
      expect(await open.getAttribute('target')).toBe('_blank');
      expect(await open.getAttribute('rel')).toContain('noopener');
      await expect(card.getByText(/^Source:/)).toBeVisible();
    }
  });
});

test.describe('review gate (production build)', () => {
  // Data-driven: works whatever has been reviewed so far (CLAUDE.md §6.15).
  const reviewedCount = (cat: string) => {
    const file = join(process.cwd(), 'src', 'data', 'questions', `${cat}.json`);
    return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as { reviewed?: string }[]).filter((q) => q.reviewed).length : 0;
  };
  const CATS = ['preop', 'intraop', 'postop', 'admin', 'equipment', 'anatomy', 'micro', 'pharm'];

  test('the live site shows only reviewed content', async ({ page }, t) => {
    test.skip(t.project.name !== 'desktop-chromium', 'one browser is enough');
    const live = CATS.filter((c) => reviewedCount(c) > 0);
    const hidden = CATS.filter((c) => reviewedCount(c) === 0);
    await page.goto(`${PROD}#/`);
    await expect(page.getByText('Unreviewed')).toHaveCount(0);
    if (!live.length) await expect(page.getByText('No categories are live yet')).toBeVisible();
    await expect(page.getByText('Live', { exact: true })).toHaveCount(live.length);
    for (const cat of hidden.slice(0, 2)) {
      await page.goto(`${PROD}#/practice?cat=${cat}`);
      await expect(page.getByText('No questions match this selection yet.')).toBeVisible();
    }
    for (const cat of live) {
      await page.goto(`${PROD}#/notes/${cat}`);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.getByText(/reviewed:/)).toHaveCount(0); // marker comment must never show
      await page.goto(`${PROD}#/practice?cat=${cat}`);
      await expect(page.getByRole('button', { name: new RegExp(`^Start ${Math.min(10, reviewedCount(cat))} question`) })).toBeVisible();
    }
  });
});
