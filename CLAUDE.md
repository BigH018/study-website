# CLAUDE.md — BigH Study Tool (CST exam study site)

> **Resuming?** Read §12 "How to resume" first, then the roadmap in §10.
> **Rule:** at the end of every roadmap step, and before ending any session, update this file: tick tasks (§10), update the file map (§4), content counts (§10), known issues (§11) and the next step (§12). Never let it go stale.
> **Working agreement:** work through the roadmap in §10 in order and **stop to check in with Harry after each step**. Don't start the next step without the go-ahead. **At the end of every step:** update this file, then **git commit** (Harry approved per-step commits on 2026-12-05).

---

## 1. Project overview

- **Name:** **BigH Study Tool** (Harry, 2026-12-05; was "CST Prep"). `SITE_NAME` in `src/config.ts`; the logo is Harry's chibi artwork (`components/Logo.tsx`). The exam is still referred to as the CST.
- **What:** a free study website (a personal study tool, not a product) for one person (Harry's friend) preparing for the **NBSTSA Certified Surgical Technologist (CST)** exam.
- **Exam date:** `src/config.ts` `EXAM_DATE` (default **2026-12-23**) is the default. If the friend picks a date in Settings (`progress.settings.examDate`), that **overrides** it. The **effective exam date** (`getExamDate(progress)` = override ?? default) is what the countdown, Daily Plan and readiness all use. Never read `EXAM_DATE` directly in UI code. The project started on 2026-12-05, leaving about 18 days of study.
- **Goal:** pass the CST, i.e. **≥ 98 correct of 150 scored questions**. Every feature serves that goal: maximise retention of exam-weighted content in 18 days.
- **Hosting:** GitHub Pages, a public but unlisted link (no SEO and not linked anywhere; add `<meta name="robots" content="noindex">`). Repo: **github.com/BigH018/study-website** (public; `origin` remote). **Site URL: https://bigh018.github.io/study-website/** (LIVE since 2026-12-05; Microbiology is the first live category).
- **No server of our own.** Progress lives in the browser's `localStorage`. **Optional Google sign-in** (Firebase) syncs it between the PC and the iPad (§6.17); Export/import JSON still works as a backup or for people who don't sign in.
- **Devices: in scope (decided 2026-12-05).** It only has to work well on two devices:
  1. **Desktop PC**, Chrome/Edge, mouse + keyboard. Has keyboard shortcuts (§6.16).
  2. **One 13" iPad Pro (M5)**, Safari, touch + Apple Pencil, **landscape and portrait** (CSS viewport 1032×1376 / 1376×1032).

  Phones are **out of scope**: don't optimise or test for small screens. The phone bottom-tab layout from Stages 1–2 stays (it's harmless below 768px), but new work targets large screens. Layouts should use the width (e.g. question left, explanation right) rather than a narrow column. Nothing may rely on hover; all gestures use pointer events so touch and Pencil both work.
- **Release strategy (decided 2026-12-05):** the friend starts studying as soon as Microbiology is reviewed and deployed. Categories then go live **one at a time** after each passes its accuracy review (§6.15). Progress in localStorage must survive every redeploy.

## 2. Exam facts

Source: [docs/content-outline.md](docs/content-outline.md), which summarises the NBSTSA ECO PDF plus the nbstsa.org pages.

| Fact | Value |
|---|---|
| Questions | 175 (150 scored + 25 unscored pretest, randomly placed) |
| Time | 4 hours |
| Pass mark | 98 / 150 scored (effective 1/1/2024; previously 102) |
| Format | Computer-based, single-best-answer multiple choice, 4 options (A–D) |

### Categories

The 8 categories map to the ECO sub-areas. Category `id`s are used in file names, IDs and code.

| # | Category | id | ECO | Exam items | Bank target | Colour | ID prefix |
|---|---|---|---|---|---|---|---|
| 1 | Preoperative Care | `preop` | I.A | 19 | 200 | yellow `#EAB308` | `PRE` |
| 2 | Intraoperative Procedures | `intraop` | I.B | 68 | 550 | red `#DC2626` | `INT` |
| 3 | Postoperative Procedures | `postop` | I.C | 10 | 120 | orange `#EA580C` | `POS` |
| 4 | Administrative & Personnel | `admin` | II.A | 7 | 100 | grey `#6B7280` | `ADM` |
| 5 | Equipment, Sterilization & Maintenance | `equipment` | II.B | 16 | 180 | green `#16A34A` | `EQP` |
| 6 | Anatomy & Physiology | `anatomy` | III.A | 18 | 200 | blue `#2563EB` | `ANA` |
| 7 | Microbiology | `micro` | III.B | 6 | 80 | pink `#DB2777` | `MIC` |
| 8 | Surgical Pharmacology | `pharm` | III.C | 6 | 80 | purple `#9333EA` | `PHA` |
| | **Total** | | | **150** | **1510** | | |

Yellow is light, so it needs dark text when used as a background. All category colours are used as accents (left border, chip, bar) with neutral text, so contrast stays AA.

## 3. Tech stack and decisions

| Choice | Why |
|---|---|
| **React + Vite + TypeScript** (`react-ts` template) | Fast dev server, tiny static build, and types guard the content schemas. |
| **Tailwind CSS** (v4 via `@tailwindcss/vite`) | Quick, consistent styling with no CSS files to manage. **Container queries** (`@container` on `<main>`, variants like `@4xl:`) drive two-column layouts, so they react to the space actually left beside the sidebar (iPad portrait ≈ 776px of content = one column; landscape/desktop = two). |
| **react-router-dom with `HashRouter`** | GitHub Pages has no SPA fallback. Hash URLs (`/#/practice`) survive refreshes and deep links. |
| **`base: './'` in vite.config.ts** | Relative asset paths work under any repo name (`user.github.io/<anything>/`) because HashRouter never changes the real path. No repo name is hard-coded. Verify in Stage 5 with `npm run build && npm run preview`. |
| **localStorage** via the `useProgress` hook | No backend or accounts, works offline once loaded. Wrapped in try/catch (private mode, quota). Schema is versioned with `migrate()`. |
| **Lazy-loaded content** (`import.meta.glob(..., { import: 'default' })` → dynamic `import()`) | Each category's JSON is its own chunk, so the first paint stays small even with about 1500 questions. |
| **Dark mode: Tailwind class variant** (`@custom-variant dark (&:where(.dark, .dark *))` in index.css) | `.dark` on `<html>` is set by `lib/theme.ts` (System / Light / Dark, per device in `localStorage['cst-theme']`, not synced) and by an inline script in index.html before first paint (no white flash). Every light colour class has a `dark:` twin next to it (see §9). |
| **react-markdown + remark-gfm** | Renders `src/notes/*.md`, including comparison tables. |
| **Charts are hand-rolled SVG** | One small line chart (mock scores) doesn't justify a charting library. |
| **Drag-and-drop:** `@dnd-kit/core` PointerSensor (mouse, touch **and Apple Pencil**, via pointer events) + KeyboardSensor, plus a **tap-to-select, tap-to-place** fallback | Works the same with mouse, finger and Pencil in Safari. Tapping is always available. |
| **Flashcard swipe:** own pointer-event handler | No gesture library needed for left/right swipe. |
| **`tsx`** runs `scripts/*.ts` | The validation script imports the same `src/types.ts` and `src/config.ts`. |
| **Firebase (Spark/free): Auth (Google) + Firestore**, SDK v13, lazy-loaded (§6.17) | Sign-in + sync on static hosting with no server. One doc per account, owner-only rules. Only downloaded by devices that signed in (~170 KB gz chunk). |
| **GitHub Actions → Pages** | Each push to `main` runs validate, then pdfs (from Stage 4.5), then build, then deploys. |
| **PDF workbooks are generated from the same JSON content** (`scripts/generate-pdfs.ts`, Stage 4.5) | **One source of truth: nothing is written twice.** A fix to a question in `src/data/` fixes the website *and* the PDFs on the next deploy. PDFs are build output, never hand-edited. |
| **PDF library: `pdfkit`** | Supports what GoodNotes uses: outline/bookmarks (`doc.outline`), named destinations and internal `goTo` links (question ↔ answer), and embedded TTF fonts. Notes diagrams (SVG) are drawn with `svg-to-pdfkit`. Notes markdown is parsed with `remark-parse` + `remark-gfm` (the same GFM dialect the website renders). |

Non-goals: our own server, analytics, or service-worker/PWA (maybe later, see §11). Accounts exist only as the optional Google sign-in for sync (§6.17); nothing requires one.

## 4. File map

Legend: ✅ exists · 🔜 planned (stage). **Keep this accurate as files are added.**

```
CLAUDE.md                         ✅ this file: project memory
README.md                         ✅ public-facing overview (rewritten 2026-12-05, session 4): logo, live link, at-a-glance features, coverage
                                     table, every study mode with screenshots, scheduling, desktop/iPad/dark mode, progress + sync, accuracy, dev. No AI mentions.
                                     **Update the "What's covered" table whenever a category goes live.**
pictures/                         ✅ Harry's own images (bought from the artist; OK to publish): ico.ico + miraikitsu-chibi-gojo.jpg.
                                     Originals only; the site uses the derived files in public/ (favicon.ico, brand/)
docs/images/*.png                 ✅ 18 README screenshots, retaken 2026-12-05 (session 4) from the LIVE site with Playwright (desktop 1440×900
                                     Chromium; iPad 1032×1376 / 1376×1032 WebKit touch), seeded with demo progress (5 study days, ~313 Qs, 1 half mock)
                                     built with the app's own lib code. Scripts were in the session scratchpad (seed.mts + shots.cjs); recreate if needed
.gitignore                        ✅ node_modules, dist*, .env*, OS files, content-batches/, firebase-config.txt
.env.example                      ✅ the 4 VITE_FIREBASE_* names (committed, empty)
.env.local                        ✅ GITIGNORED: Harry's real Firebase web config (never commit). Same 4 names as the
                                     GitHub Actions secrets
firebase.json                     ✅ emulator config only (auth 9099, firestore 8080, rules file) for `npm run test:sync`
firestore.rules                   ✅ copy of the owner-only rules published in the Firebase console (users/{uid})
playwright.sync.config.ts         ✅ sync E2E: Chromium + WebKit, build on :4176 with VITE_FIREBASE_EMULATOR=1 + demo project
tests/e2e-sync/sync.spec.ts       ✅ two contexts = two devices: merge on sign-in, live updates, reset propagation,
                                     sign-out keeps data, separate accounts, sign-in restored on reload
.oxlintrc.json                    ✅ oxlint config (from the Vite template); `npm run lint`
docs/
  content-outline.md              ✅ ECO syllabus summary, subtopic codes, exam facts
  review-log.md                   ✅ accuracy-review and fix log (Stage 4+)
package.json                      ✅ scripts: dev, build, preview, validate, lint, deploy
vite.config.ts                    ✅ base './' (any repo name), react + tailwind plugins
tsconfig.json                     ✅ project references → app / node / scripts
tsconfig.app.json                 ✅ src/ (bundler resolution, strict-ish linting flags)
tsconfig.node.json                ✅ vite.config.ts
tsconfig.scripts.json             ✅ scripts/*.ts (node types, bundler resolution; imports src/config + eco)
index.html                        ✅ Vite entry (noindex, viewport-fit, theme-color, favicon, title "BigH Study Tool",
                                     inline script that applies the saved theme before first paint)
public/
  favicon.ico                     ✅ = pictures/ico.ico (32×32)
  brand/                          ✅ from pictures/miraikitsu-chibi-gojo.jpg, cropped to the blue square: logo-96.webp,
                                     logo-256.webp (header logo), apple-touch-icon.png (180, iPad home screen)
  svg/                            ✅ original notes diagrams (all reviewed), embedded in notes as ![alt](svg/<name>.svg) and in the notes PDFs:
                                     instrument-cycle (Equipment §2), traffic-areas (Preop §3), sterile-field (Preop §7), positioning (Preop §9),
                                     wound-classes (Micro §5), abdominal-incisions (Intraop §9), electrosurgery (Intraop §3), body-regions (Anatomy §2),
                                     heart-flow (Anatomy §3), needles-sutures (Intraop §8), spaulding (Equipment §2), wound-healing (Micro §4),
                                     qbl + waste-sorting (Postop §3, §5), fire-safety + radiation-alara (Admin §3), spinal-epidural +
                                     dose-math (Pharm §2, §4): 18 in all. Style: viewBox 1060 wide, pastel zones, white cards, font 14.5+, system-ui; light-drawn,
                                     dark mode via a CSS invert filter (index.css). Check text fit with the browser font AND Noto Sans (PDF)
  pdfs/                           ✅ GENERATED by `npm run pdfs` (gitignored; built in CI): cst-<cat>-questions.pdf and
                                     cst-<cat>-notes.pdf per live category, cst-mock-exam-{1…16}.pdf (as many disjoint mocks as the bank fills; 16 since 2026-12-10),
                                     manifest.json (title, file, kind, category, pages, bytes, generatedAt) read by Printables
.github/workflows/deploy.yml      ✅ on push to main: npm ci → validate → test → pdfs → build → upload-pages-artifact@v5 → deploy-pages@v5
                                     (checkout@v7, setup-node@v7 Node 24, configure-pages@v6); `npm run pdfs` runs before build;
                                     the build step gets VITE_FIREBASE_* from repo secrets (missing → no sync, app unchanged)
playwright.config.ts              ✅ E2E projects (desktop + iPad, Chromium + WebKit) and the two preview servers
tests/e2e/app.spec.ts             ✅ E2E: layout/overflow, two-column switch, practice + resume, keyboard, swipe (touch + pen),
                                     match tap/mouse-drag/pen-drag, mock (timer survives reload, navigator), cloze, case resume,
                                     review gate (data-driven: reads which categories have reviewed questions)
scripts/
  validate.ts                     ✅ CLI: prints the report from lib/validateCore.ts; `--verbose` adds per-ECO-task counts
  lib/validateCore.ts             ✅ all checks (schema, ids, ECO codes, required rationales + "Correct/Incorrect" wording,
                                     exact + near-duplicate stems (Jaccard ≥ 0.8), A–D balance ±5, key-longest ≤ 30%, key-shortest ≤ 30%,
                                     difficulty mix 30/50/20 ±15, `reviewed` date, leftover "sample" tags, notes HTML + quiz links,
                                     coverage gate: every ECO task needs questions once a category reaches its target)
  tests/logic.test.ts             ✅ node:test unit tests for lib logic + storage migration (`npm test`)
  tests/sync.test.ts              ✅ sync stamping/merge tests (idempotent, order-independent, reset-safe, sessions local)
  apply-review.ts                 ✅ `npm run apply-review -- --category <cat> [--date] [--dry-run] <findings.json>...`: applies the
                                     reviewer's exact fixes/deletes, stamps `reviewed`, adds the notes marker when every section
                                     was reviewed, validates (all-or-nothing), appends every finding to docs/review-log.md
  authoring/                      ✅ content generator scripts (see its README): lib.mjs key-balancing helper (SHOW_LONGEST=1 lists
                                     key-longest offenders; rejects explanations < 40 chars), intraop-b1…b9.mjs (questions), intraop-b10…b18.mjs
                                     (bank doubling, INT-Q-0551…1100),
                                     intraop-cards.mjs, intraop-cloze-match.mjs, intraop-cases.mjs (writes CASE-003/004 directly)
  merge-batch.ts                  ✅ `npm run merge-batch -- <batch.json> [--dry-run] [--report]`: one type + one category per batch;
                                     ids "auto" get the next free numbers; runs the full validator on the merged result and
                                     writes nothing if the batch has errors; writes the file sorted by id
  svg-to-pdfkit.d.ts              ✅ minimal types for the svg-to-pdfkit devDependency
  generate-pdfs.ts                ✅ GoodNotes PDFs from reviewed src/data + src/notes (`npm run pdfs`, §6.14); notes diagrams via svg-to-pdfkit. Test switches:
                                     --include-unreviewed, --mock-size N (never in CI)
  fonts/                          ✅ Noto Sans Regular/Bold/Italic + Noto Sans Math (fallback for → ≈ ≥), OFL.txt
src/
  main.tsx                        ✅ entry: StrictMode → HashRouter → ProgressProvider → SyncProvider → App
  App.tsx                         ✅ routes; every page React.lazy-loaded (own chunk)
  index.css                       ✅ Tailwind import, brand colour tokens, .notes markdown styles
  env.d.ts                        ✅ typing for VITE_FIREBASE_* (+ VITE_FIREBASE_EMULATOR, test builds only)
  config.ts                       ✅ EXAM_DATE, PASS_MARK, CATEGORIES (+ CATEGORY_BY_ID), MOCK_TIMER_MINUTES,
                                     LEITNER_INTERVALS, PLAN constants, effectiveExamDate(), effectiveMockTimer()
  types.ts                        ✅ all TS types (§5)
  eco.ts                          ✅ ECO leaf codes + short labels per category; ecoLabel(), ecoCategory()
  realMocks.ts                    ✅ “Real” Mocks data (§6.18): REAL_MOCKS entries (url, source, access, questions, answers, caution), REAL_MOCKS_CHECKED date
  modes.ts                        ✅ study-mode registry (path, title, method, blurb, icon): drives Home grid + nav
  data/                           ✅ S1 sample content, tagged "sample" (see §10 counts)
    questions/<cat>.json             Question[]  (3 per category)
    flashcards/<cat>.json            Flashcard[] (3 per category)
    cloze/<cat>.json                 ClozeItem[] (3 per category)
    match/<cat>.json                 MatchSet[]  (1 per category)
    cases/case-00N.json              CaseWalkthrough, one per file (001 lap chole, 002 C-section, 003 lap appendectomy, 004 TKA,
                                     005 inguinal hernia repair, 006 thyroidectomy; 005/006 unreviewed)
  notes/<cat>.md                  ✅ micro: full high-yield notes (6 sections, tables, mnemonics, quiz links). intraop: full (14 sections,
                                     quiz links for all 29 ECO tasks). Others: stubs
  lib/                            (all Node-safe except content.ts / storage.ts load+save; see §11 PDF notes)
    content.ts                    ✅ lazy loaders via import.meta.glob + in-memory cache (browser/Vite only):
                                     loadQuestions(cat)/loadAllQuestions(), flashcards, cloze, match, cases, notes
    shuffle.ts                    ✅ Fisher–Yates shuffle, seededRng (mulberry32), permutation, sample, hashString
    dates.ts                      ✅ local-date helpers: todayISO, daysBetween, addDays, parseISODate, isValidISODate
    storage.ts                    ✅ STORAGE_KEY, emptyProgress, migrate (guards every field), load/save,
                                     exportProgress / parseImport / summarize
    progressOps.ts                ✅ pure mutators used inside update(): recordQuestionAttempt, rateFlashcard, recordCloze,
                                     recordMatch, recordCaseStep, setExplain, toggleFlag, addReport, addStudySeconds,
                                     startSession / setSessionAnswer / requeue / gotoIndex / endSession
    leitner.ts                    ✅ applyQuestionResult, applyFlashRating, isDue, compareDue (§6.2)
    blueprint.ts                  ✅ blueprintCounts (largest remainder), prioritize, interleave, drawBlueprint
    scoring.ts                    ✅ categoryStats, readiness, scoreMock, scaledPassMark, streak
    answerMatch.ts                ✅ normalize, levenshtein, isClozeMatch (§6.7)
    dailyPlan.ts                  ✅ dueItems, buildDailyPlan (§6.11)
    sync.ts                       ✅ pure: stampChanges, markReplaced, mergeProgress, toSyncPayload, sameSyncedData (§6.17)
    theme.ts                      ✅ browser-only: ThemePref (system/light/dark), get/set (localStorage 'cst-theme'), applyTheme
                                     (.dark on <html> + theme-color meta), subscribeTheme (OS change, other tabs)
  sync/                           ✅ browser-only sync (§6.17)
    config.ts                     ✅ firebaseConfig from env, SYNC_AVAILABLE, SYNC_HINT_KEY ('cst-sync')
    client.ts                     ✅ LAZY (dynamic import): Firebase init, Google popup sign-in, pushMerged (transaction),
                                     watchRemote (onSnapshot), gzip encode/decode; emulator mode for tests
    engine.ts                     ✅ SyncEngine state machine: restore sign-in, debounced/rate-limited upload, flush on hide,
                                     retry with backoff, online retry; status for the UI
  hooks/
    useProgress.ts                ✅ ProgressProvider { progress, update(fn), updateSettings, replace, mergeIn, localRevision,
                                     examDate, saveError }; saves on every change, stamps changed records, syncs across tabs
    useSync.ts                    ✅ SyncProvider/useSync(): bridges SyncEngine (useSyncExternalStore) {status, user,
                                     lastSyncedAt, error, prepare, signIn, signOut, syncNow}
    useContent.ts                 ✅ useAllContent(): all questions + flashcards with id maps
    useAsync.ts                   ✅ tiny loader hook (deps must be primitives; loading is derived)
    useStudyTimer.ts              ✅ active study time → studyLog (mounted in Layout; off on /settings)
    useNow.ts                     ✅ ticking clock + formatDuration (mock timer)
    useTheme.ts                   ✅ { pref, dark, setPref } via useSyncExternalStore
    useHotkeys.ts                 ✅ desktop shortcuts (ignores typing/dialogs/modifiers) + answerKeys() helper
  components/
    Logo.tsx, ThemeToggle.tsx     ✅ round artwork logo (sidebar + phone top bar); top-bar moon/sun light↔dark button
    Layout.tsx                    ✅ top bar (countdown + sync status link when signed in + theme toggle), sidebar ≥768px (desktop + iPad), legacy bottom tabs <768px; immersive during a mock
    StudyRunner.tsx               ✅ resumable mixed q/f session runner (Practice, Review, Plan, Flashcards), summary screen
    QuestionCard.tsx              ✅ stem + options (display-order mapping), reveal with per-option rationales, showKey mode
    ConfidencePicker.tsx          ✅ Sure / Unsure / Guess (tapping submits)
    Flashcard.tsx                 ✅ tap-to-flip 3D card + swipe (right = Good, left = Again) when flipped
    RatingButtons.tsx             ✅ Again / Hard / Good / Easy
    MatchGame.tsx                 ✅ match + sort engine: dnd-kit drag (pointer/keyboard) + tap-to-place, check, retry
    ReportButton.tsx, FlagButton.tsx  ✅ report dialog → progress.reports; persistent question flag
    ReadinessMeter.tsx, ScoreChart.tsx ✅ readiness bar vs 98; SVG mock score line with pass line
    ContinueBanner.tsx, Chips.tsx, Modal.tsx  ✅ resume card; pill radio group; bottom-sheet dialog
    SyncCard.tsx, SyncDot.tsx     ✅ Settings "Sync across devices" card (hidden without config); status dot
    ShortcutHint.tsx, UnreviewedBadge.tsx     ✅ key hints (fine pointers only); dev-only "Unreviewed" chip
    CategoryCard.tsx, CategoryPicker.tsx, CategoryChip.tsx, ProgressBar.tsx, Countdown.tsx,
    PageHeader.tsx, Loading.tsx, EmptyState.tsx, ComingSoon.tsx, Icon.tsx   ✅ presentational pieces
  pages/                          ✅ all routed and functional (S2):
    Home.tsx                         dashboard: countdown, streak/today/time, continue cards, plan card, readiness,
                                     category cards, mock chart, modes grid, More
    TodayPlan.tsx                    /plan: Daily Plan blocks → StudyRunner (sessions.plan)
    Practice.tsx                     setup (category/subtopic/pool/count; ?cat=&sub=; router state {ids}) → StudyRunner
    SmartReview.tsx                  due queue → StudyRunner (requeue wrong); Leitner box table
    Flashcards.tsx                   deck (All/Due/New) → StudyRunner
    ExplainIt.tsx                    type-why → reveal → Got it / Partly / Missed it (sessions.explain)
    Cases.tsx                        list with status + step player (sessions['case:ID'])
    Cloze.tsx                        one-at-a-time typed answers with forgiving match (sessions.cloze)
    MatchSort.tsx                    set list (best score) → MatchGame
    MockExam.tsx                     setup (length, timer) → immersive runner: timer, navigator, flags, submit
    Results.tsx                      history + chart; detail: score vs pass, by-category, review/practice wrong
    Notes.tsx                        index + markdown render; "#/..." links become router buttons; tables scroll
    Settings.tsx                     appearance (Match device / Light / Dark), exam date, mock timer, daily new cap, sync card, export/import/reset, reports list + export
    Printables.tsx                   lists the PDFs from pdfs/manifest.json (workbooks, notes, mocks); links open in a new tab
    RealMocks.tsx                    /real-mocks: “Real” Mocks, links to outside practice exams with cited sources (§6.18)
```

## 5. Data schemas

All live in `src/types.ts`. Content JSON is **arrays** of these objects (except cases: one object per file). Subtopic codes are ECO leaf codes, e.g. `"III.B.1.e"` (see docs/content-outline.md).

```ts
export type CategoryId = 'preop' | 'intraop' | 'postop' | 'admin'
  | 'equipment' | 'anatomy' | 'micro' | 'pharm';
export type OptionIndex = 0 | 1 | 2 | 3;           // 0 = A ... 3 = D
export type Confidence = 'sure' | 'unsure' | 'guess';
export type ISODate = string;                       // 'YYYY-MM-DD' in LOCAL time
export type ISODateTime = string;                   // new Date().toISOString()

export interface Question {
  id: string;                    // '<PREFIX>-Q-0001'
  category: CategoryId;
  subtopic: string;              // ECO leaf code
  difficulty: 1 | 2 | 3;         // 1 recall, 2 application, 3 analysis/scenario judgement
  stem: string;
  options: [string, string, string, string];
  answer: OptionIndex;
  explanation: string;           // why the key is right (the teaching point)
  optionRationales: [string, string, string, string]; // REQUIRED, per option, index-aligned: why each is right/wrong
  reference: string;             // 'Fuller – Surgical Technology, <topic>' (topic only; no copied text)
  tags?: string[];               // e.g. ['lap-chole','instruments']
}
```
Example:
```json
{
  "id": "MIC-Q-0001",
  "category": "micro",
  "subtopic": "III.B.1.e",
  "difficulty": 2,
  "stem": "A patient undergoes an elective cholecystectomy in which the biliary tract is entered under controlled conditions with no unusual contamination. How is this wound classified?",
  "options": ["Class I – Clean", "Class II – Clean-contaminated", "Class III – Contaminated", "Class IV – Dirty/infected"],
  "answer": 1,
  "explanation": "Entering the respiratory, alimentary, genital or urinary tract under controlled conditions without unusual contamination makes a wound Class II (clean-contaminated).",
  "optionRationales": [
    "Incorrect: Class I wounds do not enter the respiratory, GI, genital or urinary tracts.",
    "Correct: the biliary tract is part of the alimentary tract and was entered under controlled conditions.",
    "Incorrect: Class III requires gross spillage from the GI tract, a major break in technique, or an open fresh traumatic wound.",
    "Incorrect: Class IV involves existing infection, perforated viscera or old traumatic wounds with devitalised tissue."
  ],
  "reference": "Fuller – Surgical Technology, surgical wound classification",
  "tags": ["wound-class"]
}
```
> **Approved by Harry (2026-12-05):** `explanation` is the short summary, and `optionRationales` is **required**: exactly 4 non-empty strings, index-aligned with `options`. `npm run validate` **fails** any question (and any case-step question) missing a rationale for any option. The UI shows each rationale under its option after answering.

```ts
export interface Flashcard {
  id: string;                    // '<PREFIX>-F-0001'
  category: CategoryId;
  subtopic: string;
  kind: 'term' | 'instrument' | 'drug' | 'fact' | 'procedure';
  front: string;                 // prompt side
  back: string;                  // answer side
  extra?: string;                // mnemonic / note shown under the back
}
// { "id":"MIC-F-0001","category":"micro","subtopic":"III.B.1.a","kind":"term",
//   "front":"Obligate anaerobe","back":"Organism that cannot survive in the presence of oxygen (e.g. Clostridium spp.)",
//   "extra":"Clostridium → gas gangrene, tetanus, C. diff" }

export interface ClozeItem {
  id: string;                    // '<PREFIX>-C-0001'
  category: CategoryId;
  subtopic: string;
  text: string;                  // exactly one '___' marks the blank
  answers: string[];             // [canonical, ...accepted alternatives]
  explanation?: string;
}
// { "id":"EQP-C-0001","category":"equipment","subtopic":"II.B.7",
//   "text":"The biological indicator organism for steam sterilization is Geobacillus ___.",
//   "answers":["stearothermophilus"],
//   "explanation":"Its heat-resistant spores make it the challenge organism for steam (and H2O2 plasma)." }

export type MatchSet = MatchPairsSet | SortSet;
interface MatchBase { id: string; category: CategoryId; subtopic: string; title: string; instructions: string; image?: string /* public/svg/... */ }
export interface MatchPairsSet extends MatchBase {
  kind: 'match';
  pairs: { id: string; left: string; right: string }[];          // 4–8 pairs
}
export interface SortSet extends MatchBase {
  kind: 'sort';
  buckets: { id: string; label: string }[];                      // 2–4 buckets
  items: { id: string; label: string; bucket: string }[];        // 6–12 items
}
// { "id":"MIC-M-001","category":"micro","subtopic":"III.B.1.a","kind":"sort",
//   "title":"Gram stain","instructions":"Sort each organism by Gram reaction.",
//   "buckets":[{"id":"pos","label":"Gram-positive"},{"id":"neg","label":"Gram-negative"}],
//   "items":[{"id":"i1","label":"Staphylococcus aureus","bucket":"pos"},
//            {"id":"i2","label":"Escherichia coli","bucket":"neg"}] }

export type CasePhase = 'setup' | 'counts' | 'positioning-prep' | 'procedure'
  | 'instrument-passing' | 'specimen' | 'closing' | 'dressing' | 'postop';
export interface CaseStep {
  id: string;                    // 's1'...
  phase: CasePhase;
  title: string;
  narrative: string;             // what is happening at this moment in the case
  question: Pick<Question, 'stem' | 'options' | 'answer' | 'explanation' | 'optionRationales'>;
  subtopic: string;              // ECO code this step tests
}
export interface CaseWalkthrough {
  id: string;                    // 'CASE-001'
  title: string;                 // 'Laparoscopic cholecystectomy'
  specialty: string;             // 'General'
  summary: string;               // patient + indication
  categories: CategoryId[];
  steps: CaseStep[];             // ~8–12, ordered setup → postop
}

// ---------- Progress (localStorage) ----------
export type Box = 1 | 2 | 3 | 4 | 5;               // 5 = mastered
export interface SRState { box: Box; due: ISODate | null }   // null when box 5
export type AttemptMode = 'practice' | 'review' | 'mock' | 'plan';
export interface Attempt { at: ISODateTime; chosen: OptionIndex; correct: boolean; confidence: Confidence | null; mode: AttemptMode }
export interface QuestionProgress { attempts: Attempt[]; seen: number; sr?: SRState; flagged?: boolean; lastExplain?: 'got' | 'partly' | 'missed' }
export interface MockResult {
  id: string; startedAt: ISODateTime; finishedAt: ISODateTime;
  total: number; correct: number; passMark: number;            // passMark scaled if total ≠ 150
  byCategory: Record<CategoryId, { correct: number; total: number }>;
  answers: { qid: string; chosen: OptionIndex | null; correct: boolean; flagged: boolean }[];
  timeUsedSec: number;
}
export interface SessionAnswer { chosen?: OptionIndex; confidence?: Confidence; correct?: boolean;
  rating?: FlashRating; flagged?: boolean; text?: string; explain?: 'got' | 'partly' | 'missed' }
export interface ActiveSession {                 // resumable session (one per mode key)
  key: 'practice' | 'review' | 'flashcards' | 'explain' | 'cloze' | 'plan' | `case:${string}` | 'mock';
  itemIds: string[];   // StudyRunner sessions (practice/review/plan/flashcards) use 'q:<id>' / 'f:<id>' refs;
                       // explain/cloze/mock/case use plain ids
  index: number; startedAt: ISODateTime;
  answers: Record<string, SessionAnswer>;        // keyed by POSITION (String(i)) — an item can be re-queued
  config?: Record<string, unknown>;              // e.g. plan: { date, blocks:[{label,start,end}] }; requeued: string[]
  mock?: { totalMs: number | null; endsAt: number | null; remainingMs: number; paused: boolean };
       // timed: endsAt = epoch ms deadline while running; paused → endsAt null + remainingMs. untimed: totalMs null
}
export interface Report { itemId: string; itemType: 'question' | 'flashcard' | 'cloze' | 'match' | 'case'; note: string; at: ISODateTime; resolved?: boolean }

export interface Progress {
  version: number;                               // STORAGE_VERSION; migrate() upgrades older shapes
  questions: Record<string, QuestionProgress>;
  flashcards: Record<string, SRState & { lastRating?: 'again' | 'hard' | 'good' | 'easy' }>;
  cloze: Record<string, { attempts: number; correct: number; lastAt: ISODateTime }>;
  match: Record<string, { bestScore: number; bestTimeSec: number; plays: number }>;
  cases: Record<string, { completedAt?: ISODateTime; stepCorrect: Record<string, boolean> }>;
  mocks: MockResult[];
  sessions: Partial<Record<string, ActiveSession>>;
  studyLog: Record<ISODate, { seconds: number; answered: number }>;  // streak + time come from this
  reports: Report[];
  settings: { examDate?: ISODate; dailyNewCap?: number; mockTimer?: MockTimerMode };
  sync?: { resetAt?: ISODateTime; settingsAt?: ISODateTime };   // §6.17 bookkeeping (optional)
}
// Sync stamps (§6.17, all optional, set by lib/sync.ts stampChanges): every record in questions, flashcards,
// cloze, match, cases and every Report has `updatedAt?: ISODateTime` = when it last changed on any device.
// Added 2026-12-05 without a STORAGE_VERSION bump (optional fields; migrate() keeps them and drops a malformed `sync`).
export type MockTimerMode = 'real' | 'full' | 'untimed';  // 206 / 240 / no limit (config MOCK_TIMER_MINUTES)
```
Example Progress (abbreviated):
```json
{ "version": 1,
  "questions": { "MIC-Q-0001": { "seen": 2, "sr": { "box": 2, "due": "2026-12-07" },
      "attempts": [ { "at": "2026-12-05T14:02:11.000Z", "chosen": 2, "correct": false, "confidence": "unsure", "mode": "practice" },
                    { "at": "2026-12-06T09:15:40.000Z", "chosen": 1, "correct": true, "confidence": "sure", "mode": "review" } ] } },
  "flashcards": { "MIC-F-0001": { "box": 3, "due": "2026-12-09", "lastRating": "good" } },
  "cloze": {}, "match": {}, "cases": {}, "mocks": [], "sessions": {},
  "studyLog": { "2026-12-05": { "seconds": 2710, "answered": 48 } },
  "reports": [ { "itemId": "MIC-Q-0007", "itemType": "question", "note": "Option C also defensible?", "at": "2026-12-05T15:00:00.000Z" } ],
  "settings": {} }
```
Storage key: `cst-study-progress`. `migrate(raw)` upgrades step by step (v1→v2→…), fills missing fields with defaults, and never discards unknown data.

## 6. Study modes and algorithms

### 6.1 Practice Questions (retrieval practice): `pages/Practice.tsx`
- Setup: category (default **Mixed**), optional subtopic (ECO code), count (10 / 25 / 50 / custom), pool (All / Unseen / Got wrong / Flagged).
- Per question: tap an option, then tap the confidence (**Sure / Unsure / Guess**), which submits. Instant feedback shows correct/incorrect, the rationale under every option, the explanation, the reference, a **Flag** button and a **Report** button.
- Saves an `Attempt` and updates SR (§6.2) after **every** answer. The session is stored in `sessions.practice` so it can be resumed.
- **Options are shuffled at display time.** Stored `answer`/`chosen` always refer to the original JSON index; the UI maps display order back.
- "Quiz me on this subtopic" links from Notes open Practice with `?cat=&sub=` preset.

### 6.2 Smart Review (spaced repetition, Leitner): `pages/SmartReview.tsx`, `lib/leitner.ts`
Intervals (`config.ts` `LEITNER_INTERVALS`), compressed for an 18-day window:

| Box | Next due after landing here |
|---|---|
| 1 | same day (due today) |
| 2 | +1 day |
| 3 | +3 days |
| 4 | +6 days |
| 5 | **mastered** (`due: null`, not scheduled) |

**Questions:** an item enters the system on its first attempt in any mode.
- Wrong → box 1 (from any box, including 5).
- Correct + **Sure** → box + 1 (can reach 5).
- Correct + **Unsure** → box + 1 but **capped at 4**, so it can't become mastered without a Sure.
- Correct + **Guess** → **no promotion** (stays in its box, box 1 if new, and capped at 4 so a guessed item can't *stay* mastered); due is recomputed for that box. *Correct-but-guessed is never mastered.*
- Mock answers have no confidence and are treated as **Unsure** when correct.

**Flashcards:** Again → box 1 · Hard → same box (min 1), due at least tomorrow · Good → box + 1 · Easy → box + 2 (cap 5).

**Due queue:** all questions and flashcards with `due <= today`, sorted by box ascending then due ascending, then **interleaved** (alternate questions and cards; spread categories). An item answered wrong in-session is re-appended once at the end of the queue. Items in box 5 are only revisited in the final-days review (§6.11) or if answered wrong elsewhere.

**Mastered** (dashboard) = questions currently in box 5.

### 6.3 Mixed Mode (interleaving): default for Practice; `lib/blueprint.ts`
- `blueprintCounts(n)`: splits n questions across categories in exam proportions (examItems/150) using the largest-remainder method.
- Draw within each category with priority: unseen → wrong last time → least recently seen.
- `interleave()`: order so no two consecutive questions share a category where possible (greedy pick from the largest remaining category that differs from the previous one). Never blocked by topic.

### 6.4 Flashcards: `pages/Flashcards.tsx`, `components/Flashcard.tsx`
- Pick a category (or All, or Due only) and a kind filter. Tap/click to flip (Space on desktop). Rate **Again / Hard / Good / Easy** (buttons, or keys 1–4). On iPad, swipe left = Again and swipe right = Good (pointer events with pointer capture, so finger and Pencil both work). Ratings feed the Leitner box (§6.2).
- Card kinds: term ↔ definition, instrument ↔ use, drug ↔ class/action, fact, procedure.

### 6.5 Explain It (elaboration): `pages/ExplainIt.tsx`
- Shows a question **with the correct answer highlighted**. The user types *why* it's right (min ~15 chars; text kept in the session only), then reveals the model explanation and option rationales, then self-marks **Got it / Partly / Missed it**.
- Effect: stores `lastExplain`. **Missed it** → SR box 1. **Got it / Partly** → no SR change. Explain-It does **not** count toward % correct (the answer was shown).
- Prefers questions previously answered wrong or guessed.

### 6.6 Case Walkthroughs (concrete examples): `pages/Cases.tsx`, `data/cases/*.json`
- About 10 cases across specialties (lap chole, TKA, C-section, appendectomy, ...). Each case has ordered steps (setup → counts → positioning/prep → procedure → instrument passing → specimen → closing → dressing → postop), and each step is a narrative plus one question with feedback.
- Results go in `progress.cases[caseId]`. These are separate from the question bank stats. Resumable via `sessions['case:<id>']`.

### 6.7 Fill-in-the-Blank (cloze): `pages/Cloze.tsx`, `lib/answerMatch.ts`
- Shows `text` with the blank, a typed answer, Check.
- `normalize()`: lowercase, trim, collapse whitespace, strip punctuation and `°`, unify unicode dashes and quotes, drop leading articles (a/an/the).
- Match if the normalized answer equals any normalized `answers[]` entry, **or** Levenshtein distance ≤ 1 for answers ≥ 5 chars (≤ 2 for ≥ 10 chars). Pure numbers must match exactly (so 250 ≠ 270).
- Shows the canonical answer and explanation. Records `progress.cloze`.

### 6.8 Match & Sort (dual coding): `pages/MatchSort.tsx`, `components/MatchBoard.tsx`, `SortBoard.tsx`
- `match`: two columns (left items fixed, right shuffled). Drag a right card onto a left slot, **or** tap left then tap right.
- `sort`: colour-coded bucket zones; drag or tap an item then tap a bucket.
- Check shows ✓/✗ per item and re-sorts wrong ones. Records best score and time. Optional original SVG (`image`) is shown above the board. Category colour accents throughout.

### 6.9 Mock Exam: `pages/MockExam.tsx`, `pages/Results.tsx`, `lib/scoring.ts`
- **150 questions** (or a half-size 50) split exactly by blueprint (19/68/10/7/16/18/6/6 for 150), drawn preferring questions not used in a previous mock, then least recently seen. Interleaved. If the bank is smaller than the mock, it uses what exists and says so.
- While a mock is running, the Layout goes **immersive**: no top bar, bottom tabs or sidebar. The category chip is hidden (the real exam doesn't show it).
- **Timer** (`settings.mockTimer`), chosen in Settings and at mock setup:
  - **Real pace: 206 min (default)**, i.e. the real exam's 240 min / 175 Qs scaled to 150 (240 × 150/175 ≈ 206).
  - **Full 4 hours: 240 min**.
  - **Untimed**: the clock counts up, with no limit.
  - The minutes come from `MOCK_TIMER_MINUTES` in `config.ts`; a shorter custom mock scales them proportionally.
- The timer stores `endsAt` (epoch ms) in the session, so it **survives refresh and close**: remaining = `endsAt - Date.now()`. Optional pause (stores `remainingMs`, clears `endsAt`); the real exam has no pause, and the UI says so. Auto-submits at 0.
- Question navigator grid (answered / flagged / current), flag for review, change answers freely, **no feedback until submit**. Submit confirms and warns about unanswered or flagged questions.
- Results: score vs pass mark (`ceil(98/150 × total)`), PASS/NOT YET, per-category bars, time used, **Review my wrong answers** (with rationales), and "Practice my wrong answers" (starts a Practice session with them). Each mock answer is logged as an `Attempt` (mode `mock`) and updates SR.

### 6.10 Study Notes: `pages/Notes.tsx`, `src/notes/<cat>.md`
- High-yield summaries per category: headings per ECO task group, mnemonics, comparison tables (GFM).
- Each `##` section ends with a "Quiz me on this subtopic" link. Notes use a markdown link of the form `[Quiz me](#/practice?cat=micro&sub=III.B.1.e)`, rendered as a button.

### 6.11 Dashboard and Daily Plan: `pages/Home.tsx`, `lib/dailyPlan.ts`, `lib/scoring.ts`
**Dashboard:**
- Countdown (days to exam).
- Streak: consecutive days with ≥ 1 answered item, ending today or yesterday.
- Questions done today.
- 8 category cards: % of bank answered, % correct (latest attempt per question), mastered count.
- Readiness meter.
- Today's Plan card with one tap to start.
- "Continue" cards for unfinished sessions.
- Mock score line chart with a 98 reference line.

**Readiness estimate** (`scoring.ts`):
- For each category, `acc = (correct + 1) / (n + 2)` over the **latest attempt** of each attempted question (Laplace smoothing, so with no data the estimate starts at 50%).
- `estimate = Σ examItems_cat × acc_cat`, out of 150.
- If a mock was completed in the last 7 days, the result is `0.5 × estimate + 0.5 × latestMockScaledTo150`.
- Display it vs 98 with a band (red < 90, amber 90–104, green ≥ 105).

**Daily Plan** (`dailyPlan.ts`, constants in `config.ts`):
```
D = daysBetween(today, examDate)                // exam day = 0
FINAL_REVIEW_DAYS = 2;  MOCK_DAYS_BEFORE_EXAM = [13, 7, 3]   // = days 6, 12, 16 of an 18-day plan
DUE_CAP = 80;  WEAK_PER_CAT = 10;  NEW_MIN = 20;  NEW_CAP = settings.dailyNewCap ?? 60

if D < 0:  "Exam done" screen.   if D == 0: "Exam day" (light notes only, no new items).
if D <= FINAL_REVIEW_DAYS:  review-only plan:
    questions whose latest attempt was wrong → flagged → correct-but-guessed → due SR items. No new items, no mock.
else:
  if D in MOCK_DAYS_BEFORE_EXAM and no mock finished today:
      headline block = "Full mock exam (4 h)"; then due items only (cap 40). Done.
  1. Due block:  due questions + flashcards (§6.2 order), cap DUE_CAP (the rest roll to tomorrow).
  2. Weak block: 2 weakest categories by smoothed accuracy (need ≥ 5 attempts; untried categories
                 are skipped here because they get covered by New), WEAK_PER_CAT each: wrong-latest first, then unseen.
  3. New block:  studyDaysLeft = D − FINAL_REVIEW_DAYS − (mock days remaining, excluding today)
                 newTarget = clamp(ceil(unseenCount / max(1, studyDaysLeft)), NEW_MIN, NEW_CAP)
                 drawn from unseen questions with blueprintCounts + interleave.
```
"Start today's plan" (`pages/TodayPlan.tsx`, route `/plan`) runs the blocks in sequence as one resumable session (`sessions.plan`, with `config.date`; a plan session from an earlier day is ignored and replaced). The plan is computed once per page visit, not on every answer, so it doesn't shift mid-study. The card shows the block sizes and estimated minutes (about 1 min per question, 15 s per flashcard).

**Shared runner:** Practice, Smart Review, Today's Plan and Flashcards all run through `components/StudyRunner.tsx`.
- Every answer is applied in **one** `update()` together with the session position, via `lib/progressOps.ts`, so a refresh never loses anything.
- Option order is seeded from `hash(session.startedAt + position)`, so a resumed question shows the same order.
- Review, Plan and Flashcards re-queue a wrong answer or an "Again" once (`requeue()`).
- Each page accepts `?resume=1` to jump straight back into its session (used by the Home "Continue" cards).

### 6.12 Report button: `components/ReportButton.tsx`
- On every question, flashcard, cloze item, match set and case step. Opens a small dialog with an optional note and saves `{itemId, itemType, note, at}` to `progress.reports`.
- Settings → Reports lists them, with **Export** (JSON download and copy-as-text) and mark resolved.

### 6.13 Progress saving and Settings: `hooks/useProgress.ts`, `lib/storage.ts`, `pages/Settings.tsx`
- `useProgress()` is a React context provider holding `Progress`. Every mutation saves synchronously to localStorage (try/catch; on failure it shows a banner suggesting export). It also listens for `storage` events so multiple tabs stay in sync.
- Study time: `useStudyTimer` adds seconds to `studyLog[today].seconds` while a study page is visible **and** there was input in the last 2 min. It flushes every 15 s and on `visibilitychange`.
- Settings:
  - Appearance: Match device (default) / Light / Dark. Device-local, never synced; the top-bar moon/sun button switches light↔dark in one tap.
  - Exam date override.
  - Daily new-question cap.
  - Mock timer: "Real pace (206 min)" / "Full 4 hours (240 min)" / "Untimed".
  - **Export progress** (downloads `cst-progress-YYYY-MM-DD.json` = `{app:'cst-study', exportedAt, progress}`).
  - **Import** (validates, migrates, shows a summary, confirms, then replaces).
  - **Reset** (type RESET to confirm).
  - Reports export.

- **Sync (§6.17):** Settings has a "Sync across devices" card when the build has Firebase config. Reset and Import also clear/replace the other synced devices (the dialogs say so when signed in).

### 6.14 Printables: GoodNotes PDF workbooks (Stage 4.5): `scripts/generate-pdfs.ts`, `pages/Printables.tsx`
The friend annotates in GoodNotes on a 13" iPad Pro with an Apple Pencil. `npm run pdfs` writes to `public/pdfs/`, and the Printables page links them for download.

**Which PDFs:**
- One **question workbook per category** (8).
- **Full mock exam PDFs** (16 since 2026-12-10; was 3): 150 questions each in blueprint proportions (19/68/10/7/16/18/6/6), with **no question repeated across any of them**. The count is computed from the bank: as many disjoint sets as every category can fill (`min(floor(reviewed_cat / blueprint_cat))`; intraop 1,100 / 68 = 16 is the limit).
- A **Study Notes PDF per category** (8), made from `src/notes/<cat>.md`.

**Content gate:** only content that has **passed the Stage 4 review** (see the PDF notes in §11) goes into a PDF.

**Workbook layout:**
1. **Questions section first, with NO answers:** question number, stem, and options as empty A/B/C/D bubbles to circle. Wide margins, plus blank writing space after each question.
2. **Answer key at the end:** question number, correct letter, `explanation`, and every option's `optionRationales` (why each wrong option is wrong).
3. **Links:** each question number links to its key entry, and the key entry links back (named destinations `q-<n>` / `a-<n>`).
4. **PDF outline (bookmarks):** sections (e.g. Questions → by ECO task; Answer key) so GoodNotes' outline panel can jump.
5. **Typography:** 11–12 pt body, page numbers in the footer, category colour in the header band.
6. **Page size:** **US Letter portrait**. The exam is US-based, and Letter's aspect ratio (0.77) is close to the iPad 13" screen (0.75), so there's less letterboxing.

**Mock PDFs:**
- Sets are chosen deterministically from reviewed questions: one fixed seeded shuffle per category, mock m takes slice m, interleaved with seed m + 1. So they are stable between builds unless content changes, and **adding mocks never changes the earlier ones** (verified 2026-12-10: mocks 1–3 identical before/after going to 16).
- At least 3 mocks (`MOCK_MIN`) need 3× each category's blueprint count of reviewed questions (preop 57, intraop 204, postop 30, admin 21, equipment 48, anatomy 54, micro 18, pharm 18); if short, mocks are skipped with a have/need message. To get 17+ mocks, intraop needs 68 more reviewed questions per extra mock.

**Notes PDFs:**
- `#` gives the title and each `##` becomes a bookmark.
- Tables, lists, bold and blockquotes are rendered; SVG images from `public/svg/` are embedded.
- In-app links (`#/...`, e.g. "Quiz me") are dropped.

**Pipeline:**
- The deploy workflow runs `validate → pdfs → build`, so PDFs regenerate automatically whenever content changes. `public/pdfs/` is copied into `dist/`.
- **Printables page:** fetches `pdfs/manifest.json` (a relative URL, which works with `base: './'`) and lists the files with size and page count. Links open the PDF in a new tab, so on iPad Safari it's Share → "Open in GoodNotes".

### 6.15 Review gate and live categories (decided 2026-12-05)
- **Only reviewed content goes live.** Every content item (Question, Flashcard, ClozeItem, MatchSet, CaseWalkthrough) has an optional `reviewed?: ISODate`. It's set during that category's Stage 4 accuracy review, once the item passes. Notes files mark review with a first line `<!-- reviewed: YYYY-MM-DD -->`.
- **Production builds** (`import.meta.env.PROD`, i.e. GitHub Pages) load **only reviewed items**. The filter lives in `lib/content.ts`, and unreviewed notes show "coming soon".
- **Dev builds** (`npm run dev`) show everything; unreviewed items carry an amber "Unreviewed" badge so Harry can review them on the iPad. `VITE_SHOW_UNREVIEWED=1` forces dev behaviour in a build (e.g. for local E2E).
- **A category is "live"** when it has at least one reviewed question. The dashboard shows each category as **Live** or **Coming soon** (and Practice/Mock pickers show what's available), so the friend knows what's covered.
- **Release loop per category:**
  1. Generate content.
  2. Stage 4 review (fix/delete, log in docs/review-log.md, set `reviewed`).
  3. Generate that category's PDFs (4.5).
  4. Commit and push (auto-deploy).
- **Redeploys never touch progress.** localStorage is per-origin and untouched by new files. Progress is keyed by permanent item IDs. Removed items are ignored (stats iterate current content; sessions show "item removed — Skip"). `migrate()` fills any new fields with defaults; bump `STORAGE_VERSION` + add a step only if the *shape* changes. After a redeploy, an open tab may try to lazy-load a chunk that no longer exists; `main.tsx` listens for `vite:preloadError` and reloads once.

### 6.16 Large-screen layout and keyboard shortcuts (desktop + iPad)
- **Layout:** `<main>` is a container (`@container`, up to `max-w-6xl`). `QuestionCard` puts the question and options on the left and a side panel on the right at container ≥ `@4xl` (56rem), i.e. iPad landscape and desktop. The side panel holds the confidence picker before answering and the explanation, per-option rationales and Next after. Narrower (iPad portrait) stacks the same pieces. The mock shows the question navigator as a permanent side panel when wide.
- **Keyboard shortcuts** (`hooks/useHotkeys.ts`; ignored while typing in an input or while a dialog is open). Hints appear only on fine-pointer devices (`pointer-fine:`):

  | Where | Keys |
  |---|---|
  | Questions (Practice/Review/Plan/Cases) | **1–4** or **A–D** pick an answer · **S / U / G** = Sure / Unsure / Guess (submits) · **Enter** = Next · **F** = flag |
  | Flashcards | **Space** = flip · **1–4** = Again / Hard / Good / Easy |
  | Mock exam | **1–4 / A–D** answer · **← / →** previous / next · **Enter** next · **F** flag · **N** navigator |
  | Explain It | after revealing: **1 / 2 / 3** = Got it / Partly / Missed it |
  | Cloze | **Enter** = Check, then Next |
- **iPad:** swipes and drag-and-drop use pointer events (dnd-kit PointerSensor; the flashcard uses `setPointerCapture`), so finger and Apple Pencil both work. Tap targets are ≥ 44px. No hover-only UI.

### 6.17 Google sign-in and progress sync (built 2026-12-05): `lib/sync.ts`, `sync/*`, `hooks/useSync.ts`, `components/SyncCard.tsx`
- **Optional and additive.** localStorage stays the primary store; the app works offline and without an account. Signed in, progress also lives in Firestore `users/{uid}` (one document per Google account). Rules (`firestore.rules`, published in the console): read/write only if `request.auth.uid == uid`.
- **Config:** 4 env vars `VITE_FIREBASE_API_KEY / _AUTH_DOMAIN / _PROJECT_ID / _APP_ID`, from `.env.local` locally (gitignored) and GitHub **repo secrets** in CI (deploy.yml passes them to the build step). Any missing → `SYNC_AVAILABLE` false: the card is hidden and the SDK is never loaded. The web API key is still visible in the built JS (unavoidable for web sign-in); the rules protect the data.
- **Loading:** `sync/client.ts` (Firebase SDK, ~170 KB gz) is a lazy chunk. It loads only if this device signed in before (`localStorage['cst-sync']` hint) or when Settings is opened (prepare, so the popup opens straight from the tap).
- **Sign-in:** `signInWithPopup` (Google, `prompt=select_account`), auth persisted in IndexedDB. Popup, not redirect: redirect is unreliable on Safari when authDomain (`cst-study.firebaseapp.com`) ≠ site domain. Authorized domains: localhost, bigh018.github.io (+ Firebase defaults). A LAN IP (e.g. `npm run dev -- --host` on the iPad) is **not** authorized: add it in the console to test sign-in that way.
- **Document:** `{ app:'cst-study', v:1, enc:'gzip'|'json', data: Bytes|string, bytes, device, updatedAt: serverTimestamp }`. `data` = Progress JSON **minus sessions**, gzipped with CompressionStream (Safari 16.4+/Chrome). Refuses > 900 KB (1 MiB doc limit); ~1 MB of JSON gzips to well under that.
- **When it syncs:** on sign-in/app start (merge both ways); 4 s after a local change but at most every 20 s (the study timer ticks every 15 s); immediately when the tab is hidden with a pending change; on `online`; live via `onSnapshot` from other devices; retries after failure at 5 s / 15 s / 1 min / 5 min. Every upload is a **transaction**: read cloud → `mergeProgress(local, cloud)` → write if different → merge the result into local. So nothing is ever overwritten blindly.
- **Merge rules** (`lib/sync.ts`, unit-tested: idempotent and order-independent):
  - `useProgress.update()` runs `stampChanges(prev, next, now)`: every changed record gets `updatedAt`, settings changes set `sync.settingsAt`.
  - Questions: **attempts are unioned** (key `at|chosen|mode`, sorted), `seen` = max; SR/flag/lastExplain from the newer record.
  - Flashcards, cloze, match, cases, reports: newest `updatedAt` wins (ties: deterministic content order).
  - Mocks: union by id. studyLog: max seconds and max answered per day. Settings: newest `settingsAt`.
  - **Sessions are device-local** (never uploaded, never taken from the cloud): resuming a session on another device isn't supported (avoids double-recording).
  - **Reset/Import** call `replace()` → `markReplaced` sets `sync.resetAt`. When merging, the copy with the older resetAt only contributes records/attempts/mocks/reports changed after the newer reset, and study days after it. So a reset on one device clears the others and isn't undone by them.
  - `mergeIn()` applies cloud data without stamping and without bumping `localRevision` (no upload loop).
- **UI:** Settings card (sign in / signed in as, status, Sync now, Sign out; sign-out keeps local data). Top bar shows a cloud + status dot (text from `lg`) linking to Settings while signed in.
- **Tests:** `npm test` (merge logic) and `npm run test:sync` (Playwright against the Auth + Firestore emulators, project `demo-cst-study`, real `firestore.rules`; emulator hooks exist only in builds with `VITE_FIREBASE_EMULATOR=1`). The real Google popup can't be automated: test it by hand (§12).

### 6.18 “Real” Mocks (added 2026-12-10): `pages/RealMocks.tsx`, `src/realMocks.ts`, route `/real-mocks`
- Harry asked for real (not generated) mocks found online, in their own section called "quote unquote real mocks", with sources cited. Sidebar "More" + the Home "More" list link to it.
- **Links only, never copied.** Their questions belong to their publishers, and §7 rule 1 forbids reusing them (the NBSTSA's own sample questions included). Each card shows the publisher, access (Free / Free with account / Free via library / Paid), question count, format, answer feedback, a "Heads up" quality warning where needed, the **Source** URL where it was found, and an "Open on <site>" button (new tab, `noopener noreferrer`).
- Groups: Official (NBSTSA: 5 sample Qs at the end of the ECO PDF; Practice Exam Hub $75, 150 Q, 3 h; PSI store CST Practice Exam), Free (PracticeQuiz 80 Q; OpenExamPrep 220+ claimed; Mometrix; Practice Test Geeks Test 2, ~175 Q, low quality), Account/trial (Pocket Prep 30 free; BoardVitals trial), Library (LearningExpress, 2 full-length exams, found via a college libguide).
- Every entry was opened and checked on `REAL_MOCKS_CHECKED` (2026-12-10). Not listed, with the reason on the page: Quizlet/GoConqr (user-made, often copies of paid exams), StatPearls (403), Peterson's (couldn't check), Test Prep Review (= Mometrix). **To refresh:** re-open every URL (a web-fetch subagent per few URLs), update counts/prices, bump the date. E2E `real mocks` test checks every card has an https link and a Source.

## 7. Content rules (non-negotiable)

1. **Original content only.** Never copy, paraphrase closely or "reword" items from commercial banks or prep products (Pocket Prep, BoardVitals, Mometrix, AST/Lange/Kaplan practice books, NBSTSA practice tests, Quizlet sets, etc.), including the 5 sample questions in the ECO PDF. Write from knowledge of standard surgical technology practice.
2. **Syllabus = NBSTSA ECO** ([docs/content-outline.md](docs/content-outline.md)). Every item has an ECO leaf `subtopic`. All 139 leaf codes must be covered. Weight coverage within a category toward the high-yield tasks.
3. **Scenario-based style:** most questions put the candidate in the OR ("During a laparoscopic cholecystectomy the surgeon asks for…", "While setting up for a TKA you notice…"). Pure recall is allowed for difficulty-1 items but should be ≤ 30% of a category.
4. **Difficulty mix per category:** about 30% difficulty 1, 50% difficulty 2, 20% difficulty 3.
5. **Explanations:** `explanation` gives the principle. `optionRationales` explains every option, and each distractor's rationale says *why it's wrong* (not just "incorrect").
6. **Answer balance:** keyed positions A–D about 25% each per category (validator tolerance ±5 points). Options must be plausible, parallel in form and similar in length. **The key may be the single longest option in at most 30% of a category's questions** (validator warning; Harry, 2026-12-05). Write that way from the start: draft distractors at the same length and detail as the key, rather than fixing it afterwards. Avoid "all/none of the above" and avoid "EXCEPT/NOT" stems unless the negative is capitalised (use sparingly).
7. **One defensible answer only.** If practice varies by facility, the stem must say "according to AORN/AST standards" or similar, or the item is rewritten.
8. **No copied images.** Diagrams are simple original SVGs in `public/svg/`.
9. **References:** cite textbook topic areas (e.g. "Fuller – Surgical Technology, steam sterilization"; "Alexander's Care of the Patient in Surgery, positioning"; "AORN Guidelines, sterile technique"). Topic only, never quoted text.
10. Use US conventions (°F with °C, US drug names, e.g. "lidocaine (Xylocaine)").

### Stage 4 review process (Harry, 2026-12-05)
- Accuracy reviews are done by a **separate subagent that did not write the content**. Its brief gives it only CLAUDE.md, docs/content-outline.md and the item files to read, and no other context from the authoring session, so the work isn't grading itself.
- The reviewer acts as a strict CST instructor:
  - Is the key correct per standard surgical technology references?
  - Is there exactly one defensible answer?
  - Are the explanation and every rationale accurate?
  - Do the cards, cloze items, sets and notes match the facts?
- It returns a verdict per item (`pass` / `fix` / `delete`) with the problem and the exact fix. It does **not** edit files.
- The main session applies the fixes as specified, logs **every finding** in docs/review-log.md, then stamps `reviewed` on each item that passes or was fixed, plus the notes marker. Deleted items are removed and logged; their IDs are never reused.
- Large categories are split across several reviewer subagents running in parallel (e.g., by ID range), each with the same brief.

## 8. Commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR (http://localhost:5173/#/) |
| `npm run dev -- --host` | Same, but reachable from the iPad on the same Wi-Fi (use the "Network:" URL it prints). Dev mode also shows **unreviewed** content, marked with a badge (§6.15) |
| `npm run lint` | oxlint over the project |
| `npm run build` | `tsc -b` type-check, then a production build to `dist/` |
| `npm run preview` | Serves the built `dist/` locally to check the production build |
| `npm run test:e2e` | Playwright (`playwright.config.ts`, `tests/e2e/app.spec.ts`; runs `npm run pdfs` first). Projects: desktop-chromium, desktop-webkit (1920×1080), ipad-portrait-webkit (1032×1376), ipad-landscape-webkit (1376×1032, touch). It builds twice: `dist-e2e` with `VITE_SHOW_UNREVIEWED=1` on :4174 for the flows, and a real production build in `dist-prodcheck` on :4175 for the review-gate test. Browsers: `npx playwright install chromium webkit` (one-time) |
| `npm test` | `tsx --test scripts/tests/*.test.ts`: node:test unit tests for the pure logic (Leitner, blueprint, cloze matching, daily plan phases, scoring, streak, sync merge). Also proves those modules are Node-safe |
| `npm run test:sync` | Sync E2E against the Firebase emulators (`npx firebase-tools@15 emulators:exec … playwright test -c playwright.sync.config.ts`). **Needs Java 11+** on PATH (none installed system-wide on Harry's PC; the 2026-12-05 run used a portable Temurin JRE 21 in the session scratchpad with `JAVA_HOME` set). ~2 min, 8 tests (Chromium + WebKit) |
| `npm run validate` | `tsx scripts/validate.ts`: checks all content against schemas and rules (§9) and prints counts vs targets. Exits non-zero on errors (warnings don't fail) |
| `npm run pdfs` | `tsx scripts/generate-pdfs.ts`: builds the GoodNotes PDF workbooks, notes PDFs and the mock-exam PDFs (16 at 3,020 Q) from reviewed content into `public/pdfs/` plus `manifest.json` (§6.14). Run before `npm run dev` to see them locally |
| `npm run merge-batch -- <file> [--dry-run]` | Validates a batch JSON array against the whole bank and appends it to `src/data/<type>/<cat>.json`. Nothing is written if the batch has errors |
| `npm run apply-review -- --category <cat> <findings.json>...` | Applies Stage 4 reviewer findings (§7 review process), stamps `reviewed`, and logs them in docs/review-log.md |
| `npm run deploy` | `validate && test && build && git push`. The push to `main` triggers the GitHub Actions deploy (S5); this is just a pre-flight check |

## 9. Conventions

- **Naming:**
  - Components are `PascalCase.tsx` with one component per file and a default export.
  - Hooks are `useX.ts`. Lib modules are `camelCase.ts` with named exports and pure functions (no React) so they're easy to test.
  - Content files are named by category id.
  - IDs: `<PREFIX>-Q-0001` (questions), `-F-` (flashcards), `-C-` (cloze), `-M-001` (match sets), `CASE-001`. **IDs are permanent:** never renumber or reuse an ID, because progress is keyed by ID. To delete an item, remove it and log it in review-log.md.
- **Component style:**
  - Function components with typed props interfaces and Tailwind classes inline.
  - Tap targets are ≥ 44px (`min-h-11`), base text 16px+, max content width `max-w-2xl` on desktop.
  - Category colours come from `config.ts` (never hard-code).
  - **Dark mode:** every light-theme colour class needs a `dark:` twin, e.g. `bg-white dark:bg-slate-900`, `text-slate-600 dark:text-slate-300`, `border-slate-200 dark:border-slate-700`, `bg-green-50 dark:bg-green-950/40`, `text-brand-700 dark:text-brand-300`. Solid buttons (`bg-brand-700 text-white`) need none. Give every border an explicit colour (Tailwind v4 defaults to currentColor, which glows in dark mode). No hex colours in components: use classes (`fill-*`, `stroke-*`). The 2026-12-05 conversion was done by a scratchpad codemod with this mapping; the rebrand commit shows it.
  - Keep state in pages and use components for presentation.
- **Dates:** always use `lib/dates.ts` local-date helpers (`todayISO()`), never `toISOString().slice(0,10)` (UTC bug).
- **How content is authored (used for Micro, reuse for every category):**
  1. Write the items in a small throwaway Node script in the session scratchpad (not the repo). Each question is written **key-first**, `q(subtopic, difficulty, stem, [key, d1, d2, d3], [whyKey, whyD1, whyD2, whyD3], explanation, reference)`.
  2. The script places keys from a **pre-balanced, seeded list of positions** (so the category ends exactly 25% A–D, taking existing keys into account), shuffles distractors, and adds the "Correct: "/"Incorrect: " prefixes.
  3. It prints the key-longest % and difficulty mix, and writes one batch per ECO task to `content-batches/`.
  4. Write keys and distractors at matching length from the start (target ≤ 30% key-longest). If the script reports more than 30%, adjust the wording (keep facts identical) and regenerate.
  5. Then run `merge-batch` per file. The JSON in `src/data` is the source of truth; the script is disposable.
- **Adding a question batch:**
  1. Write about 25 items as a JSON array to `content-batches/<cat>-<sub>-<n>.json`. Continue IDs from the highest existing ID in that category.
  2. Run `npm run merge-batch -- content-batches/<file>`, which validates the batch and appends it.
  3. Run `npm run validate`.
  4. Update the counts in §10.
  5. Delete the batch file (or keep it, since `content-batches/` is gitignored).
- **Adding a study mode:**
  1. Add the page in `src/pages/` and its route in `App.tsx`, plus a nav/Home entry.
  2. Put pure logic in `src/lib/`.
  3. Add any new progress fields to `Progress` and bump `STORAGE_VERSION` with a `migrate` step.
  4. Add it to §6 and §4 here.
- **Fixing a reported question:**
  1. Find it by ID in the category JSON and fix it.
  2. Log the fix in docs/review-log.md.
  3. Run `npm run validate`.
  4. Commit and push (auto-deploys).
  5. Ask the user to mark the report resolved in Settings.
- Commits: small and descriptive. Don't commit `dist/` or `content-batches/`. **No "Co-Authored-By: Claude" trailer or any AI attribution** in commit messages (Harry, 2026-12-05). History was rewritten on 2026-12-05 to remove the earlier trailers; the old history is kept locally as tag `backup/before-trailer-strip` (not pushed).

## 10. Status / progress log

### Roadmap

One ordered list. Work top to bottom: tick a step only when it is fully done, then commit and check in with Harry before starting the next one. (Older notes and commit messages use stage numbers: **Stage 3** = writing content, **Stage 4** = independent accuracy review, **Stage 4.5** = PDF workbooks, **Stage 5** = deploy.)

**Every category goes through the same routine**, and is only "done" at the end of it:
1. Write the content: questions to the bank target, flashcards, cloze, match/sort sets, full notes, and any case walkthroughs for it (§9 authoring workflow).
2. Harry's quality review (`npm run dev -- --host` on the iPad).
3. Independent accuracy review by reviewer subagents (§7), then `npm run apply-review`, which stamps `reviewed`.
4. Commit and `git push origin main`. The category goes live, because production shows only reviewed items (§6.15).
5. Its PDFs (workbook + notes) are built automatically on that deploy. Update the README "What's covered" table and the §10 counts.

#### Done

- [x] **Syllabus and project memory** (2026-12-05): NBSTSA ECO summarised in docs/content-outline.md; exam facts checked against nbstsa.org; this file and docs/review-log.md.
- [x] **Project setup** (2026-12-05): Vite + React + TS, Tailwind v4, HashRouter, lazy content loaders, all 12 pages routed, sample content (3 Q / 3 cards / 3 cloze / 1 set per category, 2 cases).
- [x] **Progress saving and every study mode** (2026-12-05): storage + migrate + export/import, dashboard, Practice/Mixed, Smart Review (Leitner), Flashcards, Explain It, Cases, Cloze, Match & Sort, Mock Exam + Results, Notes, Daily Plan, Report button, Settings.
- [x] **Desktop + iPad, quality tooling** (2026-12-05): large-screen layouts, keyboard shortcuts, touch/Pencil gestures, review gate (`reviewed` field, production filter, dev "Unreviewed" badge, Live / Coming soon), redeploy safety, Playwright E2E (51 pass / 17 skipped by design), full validator, `merge-batch`, `apply-review`, 24 unit tests.
- [x] **Microbiology: live** (2026-12-05). Content: 80 Q, 84 cards, 43 cloze, 5 sets, full notes. Independent review: 3 reviewers, 218 items, 201 passed, 15 fixed, 0 deleted; everything stamped `reviewed: 2026-12-05`.
- [x] **Deploy to GitHub Pages** (2026-12-05): GitHub Actions workflow (validate → test → build → deploy), Pages source set to "GitHub Actions". **To redeploy: commit, `git push origin main`, then `gh run watch`.** Live at https://bigh018.github.io/study-website/.
- [x] **Plain wording for the student**: build-stage jargon removed from the UI.
- [x] **PDF workbooks (GoodNotes)** (2026-12-05): `npm run pdfs` (`scripts/generate-pdfs.ts`) builds, from reviewed content only, a question workbook and a study-notes PDF per live category plus 3 disjoint 150-Q mock exams (skipped with a have/need message until every category has 3× its blueprint count reviewed). Runs in the deploy workflow before build; the Printables page lists `pdfs/manifest.json`. New categories get their PDFs automatically when they go live. Still to try by hand: download → GoodNotes on the iPad.
- [x] **Intraoperative Procedures: live** (2026-12-05). Content: 550 Q over all 29 ECO tasks, 190 cards, 40 cloze, 6 sets, full notes, CASE-003 (lap appendectomy) and CASE-004 (TKA); CASE-001/002 re-checked. Approved by Harry. Independent review: 8 parallel reviewers (Q by ID range ×6, cards/cloze/sets, notes + cases), 1,128 items (incl. 14 notes sections and 28 case steps): 64 fixed (1 major: CASE-002 step 2 timing), 0 deleted; 3 follow-up consistency edits. Everything stamped `reviewed: 2026-12-05`; README table updated.

#### Next (in order)

1. [x] **Sign in with Google to sync progress** (built and tested 2026-12-05, session 3; design in §6.17). Firebase setup verified against the live project (API key valid, Google provider enabled, authorized domains include bigh018.github.io + localhost, Firestore refuses unauthenticated reads with 403). Config moved to `.env.local` (gitignored) and `firebase-config.txt` deleted. Unit tests 35/35, sync E2E 8/8 (twice), existing E2E 55 pass / 17 skipped, validate 0/0, lint and build clean. **Not yet active on the live site. Harry must do the 3 steps in §12 first** (add the repo secrets, try a real Google sign-in on the PC and the iPad, then redeploy).
2. [x] **Preoperative Care** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (200 Q target), through the routine above. **Content written 2026-12-05 (session 3), routine step 1 done:** 200 Q (all 27 tasks; keys 50/50/50/50; difficulty 53/108/39; key-longest under 30%), 138 cards, 40 cloze, 5 sets, full notes (11 sections, quiz links for all 27 tasks). Generators: `scripts/authoring/preop-b1…b6.mjs`, `preop-cards.mjs`, `preop-cloze-match.mjs`. **Waiting for routine step 2 (Harry's quality review on the iPad: `npm run dev -- --host`)**, then the independent review (§7) and push.
3. [x] **Anatomy & Physiology** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (200 Q). **Content written 2026-12-05 (session 3), routine step 1 done:** 200 Q (33/33 codes; keys 50/50/50/50; difficulty 51/110/39), 172 cards, 40 cloze, 5 sets, full notes (9 sections, quiz links for all 33 codes). Generators `scripts/authoring/anatomy-*.mjs`. Reviewed and live.
4. [x] **Equipment, Sterilization & Maintenance** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (180 Q). **Content written 2026-12-05 (session 3), routine step 1 done:** 180 Q (8/8 tasks; keys 45×4; difficulty 50/99/31), 120 cards, 40 cloze, 5 sets, full notes (7 sections). Generators `scripts/authoring/equipment-*.mjs`. Reviewed and live.
5. [x] **Postoperative Procedures** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (120 Q). **Content written 2026-12-05 (session 3), routine step 1 done:** 120 Q (18/18 tasks; keys 30×4; difficulty 31/65/24), 78 cards, 40 cloze, 5 sets, full notes (6 sections). Generators `scripts/authoring/postop-*.mjs`. Reviewed and live.
6. [x] **Administrative & Personnel** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (100 Q). **Content written 2026-12-05 (session 3), routine step 1 done:** 100 Q (13/13 tasks; keys 25×4; difficulty 26/55/19), 71 cards, 40 cloze, 5 sets, full notes (8 sections). Generators `scripts/authoring/admin-*.mjs`. Reviewed and live.
7. [x] **Surgical Pharmacology** (LIVE 2026-12-05, session 3: Harry said "go live"; independent review by 16 parallel reviewer subagents, all findings applied with `apply-review`, logged in docs/review-log.md, everything stamped `reviewed: 2026-12-05`) (80 Q). **Content written 2026-12-05 (session 3), routine step 1 done:** 80 Q (5/5 codes; keys 20×4; difficulty 18/46/16), 84 cards, 40 cloze, 5 sets, full notes (5 sections). Generators `scripts/authoring/pharm-*.mjs`. Reviewed and live.
8. [x] **Website rebrand** (done 2026-12-05, session 4; scope from Harry: his images as the logo, name **BigH Study Tool**, add dark mode). `ico.ico` → favicon; the artwork, cropped round, is the sidebar/top-bar logo and the iPad home-screen icon; name in the title, sidebar, PDF headers and README. Dark mode: Match device / Light / Dark (Settings → Appearance) plus a one-tap toggle in the top bar, no flash on load. Category colours and teal brand unchanged. Checked by screenshots of every mode in both themes (desktop + iPad portrait); new E2E test (4 projects).

9. [x] **Double the question bank** (DONE 2026-12-06, session 6: 3,020 questions, all reviewed and live) (Harry, 2026-12-05, session 5: the friend's only feedback was "double up the questions"). 1,510 → **3,020 new-and-original questions**, i.e. every category's bank target ×2: preop 400, intraop 1100, postop 240, admin 200, equipment 360, anatomy 400, micro 160, pharm 160. Raise `bankTarget` in `src/config.ts` to match. Each category goes through the normal routine (write → Harry's check → independent review → push live), one category at a time, highest exam weight first (intraop, preop, anatomy, equipment, postop, admin, micro, pharm) so the most-tested content lands soonest. Rules for the new questions:
   - **New questions, not rewordings of existing ones.** `merge-batch` already rejects near-duplicates (Jaccard ≥ 0.8); also avoid testing the exact same fact with the same scenario. Prefer new OR scenarios, more difficulty-2/3 application items, and the less-covered ECO tasks (`npm run validate -- --verbose` shows questions per task).
   - Same quality bar as before: ECO subtopic, all 4 rationales, keys balanced 25% A–D (the category total stays balanced), key-longest and key-shortest ≤ 30%, difficulty about 30/50/20.
   - New IDs continue from the highest in each category (never reuse).
   - Independent review before anything goes live; only reviewed questions appear on the site, so the existing bank stays live throughout.
   - Afterwards update the §10 counts table, the README "What's covered" table, and check that mocks still draw fresh questions (mock PDFs regenerate automatically).

   Progress per category (routine: write → Harry's check → independent review → push live):
   - [x] **Intraop: LIVE 2026-12-06 (session 6).** 550 new (INT-Q-0551…1100); every ECO task's count exactly doubled (I.B.3 140, I.B.9 110, I.B.14 72, …). Keys 275×4, difficulty 254/623/223 (23/57/20%), key-longest 23%, key-shortest 8%. Batches `scripts/authoring/intraop-b10…b18.mjs`. Harry checked them. Independent review: 6 reviewer subagents by ID range (slices in `content-batches/review-src/intraop2-s1…s6.json`, findings `content-batches/review/intraop2-r1…r6.json`): 522 passed, 28 fixed (1 major: INT-Q-0722 had two defensible answers), 0 deleted; applied with `apply-review --date 2026-12-06`, logged; pushed, deploy green.
   - [x] **Preop: LIVE 2026-12-06 (session 6).** 200 new (PRE-Q-0201…0400), every task doubled; keys 100×4, difficulty 105/223/72 (26/56/18%), key-longest 16%. Batches `preop-b7…b10.mjs`. Harry checked them. Independent review: 3 reviewers (`preop2-s1…s3` / `preop2-r1…r3`): 188 passed, 12 fixed (1 major: PRE-Q-0304, inner-glove size had two defensible answers), 0 deleted; pushed, deploy green.
   - [x] **Anatomy: LIVE 2026-12-06 (session 6).** 200 new (ANA-Q-0201…0400), all 33 codes doubled; keys 100×4, difficulty 28/52/20%, key-longest 20%. Batches `anatomy-b7…b10.mjs`. Harry checked them. Review: 3 reviewers (`anatomy2-s/r1…3`): 183 passed, 17 fixed (all minor), 0 deleted; pushed, deploy green.
   - [x] **Equipment: LIVE 2026-12-06 (session 6).** 180 new (EQP-Q-0181…0360), all 8 tasks doubled (II.B.7 114, II.B.2 68, II.B.1 52, …); keys 90×4, difficulty 97/193/70 (27/54/19%), key-longest 14%, key-shortest 14%. Batches `equipment-b7…b9.mjs`. Review: 3 reviewers (`equipment2-s/r1…3`): 166 passed, 14 fixed (all minor), 0 deleted; pushed, deploy green.
   - From Postop on, Harry said to skip his check ("just assume they are good and continue till all questions are doubled"): write → independent review → push, category after category.
   - [x] **Postop: LIVE 2026-12-06 (session 6).** 120 new (POS-Q-0121…0240), all 18 tasks doubled; keys 60×4, difficulty 66/130/44. Batches `postop-b4…b5.mjs`. Review: 2 reviewers (`postop2-s/r1…2`): 105 passed, 15 fixed (all minor), 0 deleted; pushed, deploy green.
   - [x] **Admin: LIVE 2026-12-06 (session 6).** 100 new (ADM-Q-0101…0200), all 13 tasks doubled; keys 50×4, difficulty 57/106/37. Batches `admin-b4…b5.mjs`. Review: 2 reviewers (`admin2-s/r1…2`): 92 passed, 8 fixed (all minor), 0 deleted; pushed, deploy green.
   - [x] **Micro: LIVE 2026-12-06 (session 6).** 80 new (MIC-Q-0081…0160), all 6 codes doubled; keys 40×4, difficulty 53/84/23, key-longest 21%, key-shortest 15%. Batch `micro-b4.mjs`. Review: 2 reviewers (`micro2-s/r1…2`): 66 passed, 14 fixed (all minor; MIC-Q-0158 rewritten because it repeated MIC-Q-0123's fact), 0 deleted; pushed, deploy green.
   - [x] **Pharm: LIVE 2026-12-06 (session 6).** 80 new (PHA-Q-0081…0160), all 5 codes doubled (20/14/24/12/10); keys 40×4, difficulty 36/86/38 for the category, key-longest 11% (batch). Batch `pharm-b3.mjs`. Review: 2 reviewers (`pharm2-s/r1…2`): 74 passed, 6 fixed (all minor; PHA-Q-0119 stem reworded to "main relative contraindication" so asthma is the only defensible answer), 0 deleted; pushed, deploy green.

10. [x] **Diagrams in the study notes** (DONE 2026-12-06, session 7: 5 diagrams, all independently reviewed and live, also in the notes PDFs) (Harry approved 2026-12-05, session 4: "looks good, do all of this"; paused for his usage limit; moved after the question bank by Harry, 2026-12-05, session 5). Example already made on branch **`diagrams`** (commit 863b6bc, NOT on main, NOT reviewed): `public/svg/instrument-cycle.svg` (one-way instrument cycle, soiled/clean/sterile zones, facts only from the reviewed Equipment notes), embedded at the top of Equipment notes §2 as `![…](svg/instrument-cycle.svg)`; index.css adds `.notes img` styling and `.dark .notes img[src$=".svg"] { filter: invert(0.88) hue-rotate(180deg) }` so light-drawn diagrams turn dark in dark mode (checked by screenshot: works). Notes.tsx needed no change. Tasks, in order, one commit each:
   1. [x] **DONE 2026-12-06 (session 7):** branch rebased onto main, independent review (1 reviewer subagent, findings `content-batches/review/diagram-instrument-cycle-r1.json`): 37 pass, 6 minor fixes (step 5 moved into the CLEAN zone, since sterilizers are loaded from the clean side; "SOILED ITEMS"; enzymatic pre-clean; packaging; CI in every pack), logged, fast-forwarded into main, pushed, deploy green, checked live in light/dark/iPad. Tools in the scratchpad (recreate if lost): `svg-check.cjs` (renders SVGs in Chromium + WebKit, flags text overflowing its box) and `notes-shots.cjs` (screenshots a notes diagram light/dark/iPad from a URL).
   2. [x] **DONE 2026-12-06 (session 7):** traffic-areas.svg (Preop §3), sterile-field.svg (Preop §7 "Gown and gloves"), positioning.svg (Preop §9 "Safety devices"), wound-classes.svg (Micro §5). Independent review, one reviewer per diagram (`content-batches/review/diagram-<name>-r1.json`): 125 pass, 15 fix, **2 major** (positioning paired "palms up" with the brachial plexus instead of the ulnar nerve; sterile field shaded the table's front edge sterile), all applied and logged; Preop §3 traffic-areas bullet aligned with the diagram (restricted = ORs, procedure rooms, clean core; mask where sterile supplies are open). Lesson: reviewers check the drawing, not just the text, so describe the shapes' coordinates and fills in the brief. Original plan: 4 more diagrams, same style (viewBox ~1060 wide, light pastel zones, white cards, dark text, font 14.5+, system-ui; draw only facts already in the reviewed notes; check light + dark + iPad portrait by screenshot): **surgical suite traffic areas** (preop notes), **sterile field boundaries of a gowned scrub + draped table** (preop), **positioning + pressure points / nerve injuries** (preop or intraop), **wound classification I–IV** (micro). Same independent review before merge.
   3. [x] **DONE 2026-12-06 (session 7):** `drawSvg()` in generate-pdfs.ts embeds `![…](svg/<name>.svg)` paragraphs with `svg-to-pdfkit` (devDependency; types in `scripts/svg-to-pdfkit.d.ts`) as vectors, page width minus 30 pt margins; `svgForPdf()` drops title/desc, scales font sizes ×0.93 (Noto Sans is ~7% wider than the browser fonts the diagrams are laid out in) and wraps glyphs Noto Sans lacks in a tspan mapped to Noto Sans Math. Checked by rendering pages with PyMuPDF; still to try by hand: GoodNotes on the iPad. Original plan: `scripts/generate-pdfs.ts` currently skips images (comment near line 313). Add SVG embedding (e.g. `svg-to-pdfkit` dependency) scaled to the text width; check the notes PDFs open in GoodNotes.
   4. [x] **DONE 2026-12-06 (session 7):** README Study Notes section (diagrams paragraph + `docs/images/notes-diagram-desktop.png` from the live site), Printables line, project layout. Original plan: Update README (Study Notes section: mention diagrams; add one screenshot), §4 file map (`public/svg/` ✅), §10.

11. [x] **More notes diagrams** (DONE 2026-12-06, session 7: 4 more, reviewed and live, also in the notes PDFs; 9 diagrams in all) (Harry, 2026-12-06, session 7: "yes, continue until you're finished"). 4 more, same routine as step 10 (facts only from the reviewed notes; fit-checked with browser fonts and Noto Sans; one independent reviewer each, briefed with the shapes' coordinates; applied + logged; then pushed): **abdominal-incisions** (Intraop §9), **electrosurgery** monopolar vs bipolar (Intraop §3 "Electrosurgery safety"), **body-regions** quadrants/planes/directions/retroperitoneal/midline layers (Anatomy §2), **heart-flow** with valves and conduction (Anatomy §3 "Heart"). Drawn and committed unreviewed (e8d7ae2), then independent review: 123 elements, 113 passed, 10 fixed, 0 major (biggest: the coronal-plane figure faced the opposite way to its "front | back" caption; pulmonary artery now labelled "(deoxygenated)"; badge placement on the incisions); anatomy heading "organisation" → "organization"; logged; pushed, deploy green, checked live (light/dark/iPad) and in the PDFs.

12. [x] **Diagrams for every category** (DONE 2026-12-06, session 7: 9 more, reviewed and live, also in the notes PDFs) (Harry, 2026-12-06, session 7: "continue through all the topics till fully done"). Scope: every category gets at least one diagram, plus the remaining topics that are clearly easier to learn as a picture. 9 more, same routine: **waste-sorting** + **qbl** (Postop §5 Waste, §3), **fire-safety** + **radiation-alara** (Admin §3), **spinal-epidural** + **dose-math** (Pharm §2, §4), **wound-healing** (Micro §4), **spaulding** (Equipment §2), **needles-sutures** (Intraop §8). Drawn and committed unreviewed (2b6ebd6), then independent review: 236 elements, 218 passed, 18 fixed, 0 major (e.g. amniotic fluid kept out of QBL, arachnoid named under the dura, suture loops closing the full incision depth, needle at the tip of the holder's jaws, 'intermediate level = tuberculocidal'); 2 notes consistency edits (Postop 'from HIPEC', Equipment Spaulding bullet); logged; pushed, deploy green, checked live (light/dark/iPad) and in the PDFs. After this: 18 diagrams, at least one per category; the rest of the notes are tables and lists that read fine as they are.

13. [x] **More mock exams** (DONE 2026-12-10, session 8; Harry: "make more mock tests from the bank of questions"). The mock PDFs went from 3 to **16** (every one 150 Q in blueprint proportions, 2,400 different questions, none shared; the most the 3,020-question bank allows, limited by intraop). `generate-pdfs.ts` now computes the count from the bank, mocks 1–3 kept the same questions and order, and the Printables blurb shows the count. Checked: all 16 disjoint (PyMuPDF text extraction), Printables E2E (desktop + iPad), build, lint, unit tests. The in-app Mock Exam already draws a fresh set each time (prefers questions not in earlier mocks).

14. [x] **“Real” Mocks** (DONE 2026-12-10, session 8; Harry: "find real, not generated mocks online… add them to its own category… cite the source"). New page `/real-mocks` (§6.18) listing 10 outside practice exams found and checked on the web, each with its source; links only, nothing copied. E2E test added; README section added.

Running alongside: case walkthroughs at 6 (Harry, 2026-12-05: no more needed).

### Content counts (update after every batch)

| Category | Questions (current / target) | Flashcards (current / ~target) | Cloze (current / ~40) | Match sets | Notes | ECO leaf codes covered |
|---|---|---|---|---|---|---|
| preop | **400 / 400** ✓ reviewed | 138 / 120 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (11 sections), reviewed | **27 / 27** |
| intraop | **1100 / 1100** ✓ reviewed | 190 / 150 ✓ | 40 / 40 ✓ | 6 ✓ | ✓ full, reviewed | 29 / 29 |
| postop | **240 / 240** ✓ reviewed | 80 / 80 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (6 sections), reviewed | **18 / 18** |
| admin | **200 / 200** ✓ reviewed | 80 / 80 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (8 sections), reviewed | **13 / 13** |
| equipment | **360 / 360** ✓ reviewed | 120 / 120 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (7 sections), reviewed | **8 / 8** |
| anatomy | **400 / 400** ✓ reviewed | 172 / 150 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (9 sections), reviewed | **33 / 33** |
| micro | **160 / 160** ✓ reviewed | 84 / 80 ✓ | 43 / 40 ✓ | 5 ✓ | ✓ full, reviewed | **6 / 6** |
| pharm | **160 / 160** ✓ reviewed | 100 / 100 ✓ | 40 / 40 ✓ | 5 ✓ | ✓ full (5 sections), reviewed | **5 / 5** |
| **Total** | **3020 / 3020** ✓ all reviewed (doubled 2026-12-06) | **964 / ~1000** | **323 / 320** | **41** | **8 / 8 full** | **139 / 139** (question coverage) |

Case walkthroughs: 6 / ~10 (CASE-001 lap chole, CASE-002 C-section: 5 steps each, re-checked 2026-12-05, no changes; CASE-003 lap appendectomy, CASE-004 TKA: 9 steps each, from `scripts/authoring/intraop-cases.mjs`; **CASE-005 open inguinal hernia repair with mesh and CASE-006 total thyroidectomy: 9 steps each, from `scripts/authoring/cases-b2.mjs`, unreviewed**).
The 24 Stage 1 sample questions (and the sample cards, cloze, match sets and cases) **are kept as real content** (Harry, 2026-12-05). They count toward targets, must pass the finished validator (delete any that fail), and go through Stage 4 review like everything else.
Counts come from `npm run validate` (questions-only ECO coverage; `--verbose` lists questions per ECO task). **Reviewed:** everything (all 3,020 questions, every card, cloze item, set, notes file and all 6 cases); all live (§6.15).

### Session log
- **2026-12-10 (session 8, cont.):** Step 14: **“Real” Mocks** page. Web search + 4 web-fetch subagents verified ~20 candidate pages; the NBSTSA PDFs the fetcher couldn't decode were read locally with PyMuPDF (ECO: 5 sample Qs + key; the Self-Evaluation Tool is a self-rating checklist, no questions). Explained to Harry why outside questions are linked, not imported (copyright + §7).
- **2026-12-10 (session 8):** Step 13: **16 mock exam PDFs** (was 3), count derived from the bank, earlier mocks unchanged. Gotcha: `python -I` ignores `PYTHONIOENCODING`, so call `sys.stdout.reconfigure(encoding='utf-8')` in the script instead.
- **2026-12-06 (session 7):** **Roadmap step 10 (diagrams) done; the roadmap is complete.** Task 1: the `diagrams` branch rebased onto main, instrument cycle reviewed (6 minor fixes, sterilizer moved to the clean side), live. Task 2: 4 new diagrams, one reviewer subagent each; 2 major catches (palms up = ulnar nerve, not brachial plexus; table edges are unsterile), both my drawing errors, not the notes'. Task 3: diagrams in the notes PDFs. Task 4: README + this file. Scratchpad tools (recreate if needed): `svg-check.cjs` (renders SVGs in Chromium + WebKit, flags text overflowing its box; NOTO=1 SCALE=0.93 simulates the PDF fonts) and `notes-shots.cjs` (light/dark/iPad screenshots of a notes diagram from a URL); PDF pages rendered with PyMuPDF installed into the scratchpad (`pip install --target`). Gotcha: Python on Windows prints with cp1252, so set `PYTHONIOENCODING=utf-8` before printing → ≥.
- **2026-12-06 (session 7, cont.):** Harry: "continue until you're finished" → **step 11: 4 more diagrams** (incisions, electrosurgery, body organization, heart flow), reviewed (113 pass / 10 minor fixes), live. Lesson: a side-view figure's facing direction must match a left-to-right caption; reviewers caught it from the coordinates in the brief.
- **2026-12-06 (session 7, cont. 2):** Harry: "continue through all the topics till fully done" → **step 12: 9 more diagrams** so every category has at least one (waste sorting, QBL, fire safety, radiation, spinal vs epidural, dose math, wound healing, Spaulding, sutures and needles); 9 parallel reviewers (218 pass / 18 minor fixes), live. Gotcha: `svg-check.cjs` reports false overflows for titles when cards use `<g transform=translate>` (it compares the title against the cards' local-coordinate rects); look at the render instead.
- **2026-12-06 (session 6):** Roadmap step 9 started with **Intraop: 550 new questions written** (INT-Q-0551…1100, unreviewed), 9 batches (b10–b18), one commit each; `bankTarget` 550 → 1100. Each batch was planned against a dump of the existing stems for its ECO tasks so new items test new facts or new scenarios; `merge-batch` still caught 4 near-duplicates (2 of reviewed Preop/Postop/Pharm items, 1 exact Intraop stem), all replaced with different facts, plus 2 items that repeated existing facts with new numbers (swapped before merging). Same lesson as before, stronger: first drafts came out at key-longest 29–72% per batch, so each needed a distractor-lengthening pass (facts unchanged); `lenstats` checks also kept key-shortest at 2–18%. Gotcha: a scratch "swap one item" helper that cuts to the next `q(N,` also deletes a `N = '…'` section header in between (caught when I.B.20 items came out tagged I.B.19). Validate 0/0, 36 unit tests, build clean.
- **2026-12-06 (session 6, cont.):** Harry checked the new Intraop items ("all looks good"). **Independent review** of INT-Q-0551…1100 by 6 parallel reviewer subagents (~2 min each): 522 pass, 28 fix, 0 delete; applied, README updated (2,060 questions), **pushed and deployed**. Then **Preop written**: 200 new in 4 batches (b7–b10), every task doubled. Lessons: (1) drafts still came out at key-longest 53–69%; a lengthening pass fixes it but can overshoot to ~5%, so check the category-level number (`lenstats`) rather than chasing each batch; (2) watch the difficulty mix per batch: b8 came out with 3 difficulty-3 items in 63, so 5 judgement items were relabelled d3 and b9/b10 were written heavier in d3; (3) the cross-category near-duplicate check caught 2 Preop items against reviewed Equipment/Intraop items (replaced or reworded); (4) the reviewers flagged British spellings (colour, channelled), so use US spelling.
- **2026-12-06 (session 6, cont. 2):** Harry checked Preop ("I'm happy"). Preop independent review (3 reviewers): 188 pass, 12 fix, 0 delete; applied, README 2,260, **pushed and deployed**. **Anatomy written**: 200 new in 4 batches (terminology + anatomy b7–b8, physiology b9, pathology b10), all 33 codes doubled. One exact duplicate (cholelithiasis, already ANA-Q-0178) caught and replaced; the validator's 'rationale very short' warning caught one-word distractor rationales, so write each as a full reason.
- **2026-12-06 (session 6, cont. 3):** Harry checked Anatomy ("looks good"). Anatomy review (3 reviewers): 183 pass, 17 fix, 0 delete; applied, README 2,460, **pushed and deployed**. **Equipment written**: 180 new in 3 batches (b7 troubleshooting/enzymatic/separate/transport, b8 decon/inspect/restock, b9 sterilization). Fastest length fix: print each key-longest offender with all four options (`node -e` over the batch JSON), then trim the key AND lengthen one distractor in a single replacement pass; this took batches from 57–76% to 6–9% in one go (check key-shortest after: up to 24% per batch but 14% for the category).
- **2026-12-06 (session 6, cont. 4):** Harry checked Equipment, then said to skip his check for the rest and keep going until every category was doubled. Equipment review (3 reviewers): 166 pass, 14 fix → live. Then **Postop** (120 new, b4–b5; 105 pass / 15 fix), **Admin** (100 new, b4–b5; 92 / 8), **Micro** (80 new, b4; 66 / 14) and **Pharm** (80 new, b3; 74 / 6), each written → reviewed by 2 independent reviewer subagents → applied → pushed → deploy green. **Step 9 done: 3,020 questions, all reviewed and live.** Lessons: overshooting into key-shortest (Postop b4 38%) is fixed by lengthening keys slightly, so lengthen distractors only to just past the key; reviewers again caught a same-fact repeat (MIC-Q-0158 vs 0123) that `merge-batch` can't see, so dump existing stems before writing.
- **2026-12-05 (session 4):** **Rebrand done** (roadmap step 8): name BigH Study Tool, Harry's artwork as logo/favicon/home-screen icon, dark mode. Dark variants were added by a codemod (472 + 1 classes; first pass missed `@4xl:`-prefixed classes, caught in screenshots). Build, lint (1 old warning), 36 unit tests, E2E 59 pass / 17 skipped. Pushed and live; Harry confirmed Google sign-in on PC + iPad. Then README rewritten for all the new features and all 18 screenshots retaken from the live site (+ cases, printables, sync card, dark dashboard). README: new name/logo, dark-mode section, new dashboard screenshot + dark practice screenshot (the other README screenshots still show the old "CST Prep" sidebar label).
- **2026-12-05 (session 3, cont.):** After sync, wrote **all remaining content** (unreviewed, hidden on the live site): Preop 200 Q, Anatomy 200, Equipment 180, Postop 120, Admin 100, Pharm 80 (bank now **1510/1510, 139/139 ECO codes**), plus cards, cloze, match/sort sets and full notes for each, one commit per batch. Lessons: drafts drift to key-longest 60–85% per batch, so every batch needs a length pass; shortening keys overshot into a key-shortest bias in Postop/Admin (fixed, and the validator now checks key-shortest too). Five near-duplicates of reviewed Micro questions were caught by `merge-batch` and replaced.
- **2026-12-05 (session 3, scheduled autonomous run from 12:05):** Harry asked for autonomous work (no check-ins between tasks) through the roadmap. **Google sign-in + sync built** (§6.17) in 4 commits: merge groundwork (lib/sync.ts + 11 unit tests), Firebase client/engine/UI/workflow secrets, retry + emulator E2E suite, docs. Verified the Firebase project over REST before coding. Not pushed to activate: the live build has no secrets yet, so it is unchanged for the friend until Harry does §12 steps. Tooling notes: no system Java, so the emulators ran with a portable JRE in the scratchpad; Playwright WebKit on Windows sometimes drops POSTs to the emulator ("rewinding of the data stream failed"), hence generous sync timeouts (real Safari is unaffected).
- **2026-12-05 (session 1):** Stage 0 done. ECO fetched (note: the PDF footer says "Effective 1/1/2023" although the file is `2024_CST_ECO.pdf`). Exam facts verified. Harry approved the 4 decisions (see §11) and per-stage commits. Stage 0 committed.
- **2026-12-05 (session 1, cont.):** Stage 1 done and committed. Tooling note: headless Edge's `--window-size` can't go below ~500px wide, so phone checks use a DevTools-protocol script with `Emulation.setDeviceMetricsOverride` (390×844, mobile). It lives in the session scratchpad only, so recreate it if needed.
- **2026-12-05 (session 1, cont.):** Harry added **Stage 4.5, GoodNotes PDF workbooks** (spec in §6.14, constraints in §11). The Printables placeholder page is routed. Stage order is unchanged: Stage 2 is next.
- **2026-12-05 (session 1, cont.):** Stage 2 done and committed. The E2E script (DevTools protocol, scratchpad only) drives every mode. Gotcha: stopping a backgrounded `vite preview` shell can leave the Vite process alive on :4173, so kill it by PID. Not yet tried on a real phone by Harry.
- **2026-12-05 (session 1, end):** Plan given to Harry (§12). Build-stage jargon removed from the UI and deployed. Started Intraop: authoring helper and batch 1 draft moved to `scripts/authoring/` (draft not merged; key-longest needs fixing). Session ended near the usage limit.
- **2026-12-05 (session 1, cont.):** Harry chose to **keep the repo public**. Commit history was rewritten locally to remove the "Co-Authored-By: Claude" trailers (backup tag `backup/before-trailer-strip`); **the force-push was blocked by the permission system, so Harry must run `git push --force-with-lease origin main`**. Added a comprehensive README with live-site screenshots. Micro notes now match the reviewed MIC-Q-0036 on handling heavy items (logged).
- **2026-12-05 (session 1, cont.):** **Deployed** at https://bigh018.github.io/study-website/. A live check found the notes review marker (an HTML comment) rendered as visible text; it is now stripped in `loadNotes`, with an E2E guard. Harry asked about making the repo private while keeping the link working (options in §11).
- **2026-12-05 (session 1, cont.):** Harry approved Micro as the template. New rules: key-longest ≤ 30% (validator warning), and Stage 4 reviews by independent subagents. **Micro reviewed and stamped**; `apply-review.ts` and the deploy workflow were added, and `base: './'` was verified under a sub-path. Fixed a bug where Practice didn't re-read `?cat=` when only the query changed (it now re-mounts on cat/sub change).
- **2026-12-05 (session 1, cont.):** Step 1 done: desktop/iPad layouts, shortcuts, review gate, Playwright (51 pass), finished validator + merge-batch, **Microbiology complete** (80 Q / 84 cards / 43 cloze / 5 sets / notes). Self-check fixed one ambiguous distractor (MIC-Q-0046 "Lahey clamp" → "Single-tooth tenaculum"). Stopped for Harry's review.
- **2026-12-05 (session 2, cont.):** **PDF workbooks done** in 5 committed parts (deps + fonts → question workbooks → notes PDFs → mock PDFs (skipped until all categories are live) → Printables page + deploy step + E2E). Harry can't share his usage %, and Claude can't see it: keep commits small and §12 current so a new window can continue.
- **2026-12-05 (session 2, cont.):** Harry approved Intraop, confirmed he owns the `pictures/` images (bought from the artist), and asked for a clearer roadmap: §10 is now one ordered list (Done / Next) and §12 just points to it. **Intraop reviewed and live:** 8 independent reviewers, findings applied with `apply-review` (case steps applied with `python scripts/authoring/apply-case-review.py <date> <findings.json>`, since `apply-review` doesn't handle cases; ids like `CASE-003:s2`; same log format; split a mixed findings file first), 3 consistency edits logged. Validate 0/0, 24 unit tests, lint, E2E 51 pass / 17 skipped.
- **2026-12-05 (session 2):** **Intraop content complete, unreviewed.** Batch 1 fixed (key-longest 70% → 23%, +1 I.B.1, longer explanations), then batches 2–9 merged (550/550 Q; keys 137/138/137/138; difficulty 143/300/107 = 26/55/19%; key-longest 23.6%), 187 cards, 37 cloze, 5 sets, full notes, CASE-003 + CASE-004 (CASE-001/002 re-checked, no change). One commit per step. Lesson: drafts drift toward keys longer than distractors and toward short explanations; the helper now reports offenders (`SHOW_LONGEST=1`) and rejects explanations < 40 chars, and each batch needed a distractor-lengthening pass (facts unchanged). Weak or implausible distractors were replaced during those passes. Self-check fixes before review: MH cooling endpoint (stop at ~38 °C/100.4 °F) and oxytocin timing (given after the baby, not after the placenta). Validate 0/0, 24 unit tests, lint, build, E2E 51 pass / 17 skipped.
- **2026-12-05 (session 1, cont.):** Harry approved all five Stage 2 decisions. **Scope change:** desktop + 13" iPad Pro only (no phones). **Order change:** Micro first → deploy → remaining categories by exam weight, each reviewed before going live. Samples kept as real content.

## 11. Known issues / reported questions / TODO

- **Decided 2026-12-05:**
  - `optionRationales` is required and validator-enforced.
  - Mock timer defaults to real pace (206 min), with 240 min and untimed options.
  - The Settings exam date overrides the config default.
  - `base: './'`, so the site works under any repo name.
- **Stage 5:** `base: './'` verified on 2026-12-05. The production build was served under `/any-repo-name/` by a static server and checked in Chromium: home, `#/mock`, `#/notes/micro` and `#/practice?cat=micro` all load, deep links survive a reload, there were no 404s, and no requests went outside the base path.
- **Privacy (decided 2026-12-05: keep the repo public, with the `noindex` site).** Options considered: on GitHub Free, Pages needs a public repo, so making it private takes the site down. Options:
  - **GitHub Pro**: private repo, and the site stays public at the same URL.
  - **Cloudflare Pages / Netlify** (free): deploy from the private repo; the URL changes.
  - **Keep as is**: public repo, `noindex` site.

  The account plan shows as null via the API, so check github.com/settings/billing.
- Pass mark and time come from nbstsa.org, not the ECO. Re-check close to the exam date.
- **PDF generation notes (Stage 4.5).** These are constraints on work done *before* 4.5 so the PDFs don't need rework later:
  1. **One source of truth.** The PDF script reads `src/data/**` and `src/notes/*.md` directly with `fs`, like `validate.ts`. Never create PDF-only copies of content.
  2. **Keep shared modules Node-safe.** `generate-pdfs.ts` will import `src/config.ts`, `src/eco.ts`, `src/types.ts` and `src/lib/shuffle.ts`. Keep these free of browser- or Vite-only APIs (`import.meta.glob`, `window`, `localStorage`). Those belong only in `lib/content.ts`, `lib/storage.ts`, hooks and components. The same rule applies to any new lib (blueprint.ts should stay pure so the mock PDFs can reuse its blueprint split).
  3. **Stored option order is what prints.** The website shuffles options at display time, but PDFs print the JSON order. That's why A–D key balance in the stored JSON matters (the validator enforces it at 25% ±5).
  4. **Review gate.** Implemented as `reviewed?: ISODate` on every content type, plus `<!-- reviewed: YYYY-MM-DD -->` in notes (§6.15). PDFs include only reviewed items, the same rule production uses.
  5. **Notes markdown subset.** Use only headings (`#` title, `##` sections, which become PDF bookmarks), paragraphs, lists, bold/italic, GFM tables, blockquotes, and images from `public/svg/`. No raw HTML or JSX. In-app links (`#/...`) are fine because the PDF drops them.
  6. **Fonts and Unicode.** Content uses ₂, ≈, →, ×, ¾, curly quotes and en dashes. PDFKit's built-in Helvetica (WinAnsi) can't render several of these, so embed an open-licence TTF with full coverage (e.g. Noto Sans) in `scripts/fonts/`. Validator idea for Stage 4.5: warn on characters the chosen font lacks.
  7. **Generated output.** `public/pdfs/` will be gitignored and built in CI (validate → pdfs → build) to avoid binary churn in git. Not added to .gitignore yet.
  8. **Mock PDF supply.** Three disjoint 150-question sets need at least 3× the blueprint count of *reviewed* questions per category (§6.14). Current bank targets exceed this comfortably.
- Bundle size: the intraop questions chunk is **904 KB raw / 226 KB gzipped at 1,100 questions** (2026-12-06; unreviewed items are in the chunk and filtered at load). Acceptable when lazy-loaded; split per subtopic if it becomes a problem as other categories double.
- Possible later: PWA/offline caching; merge (rather than replace) on import.
- E2E: one unexplained failure in about 480 runs (2026-12-05, not reproducible). `retries: 1` is set, and Playwright reports a retried pass as **flaky**. Investigate if it shows up again.
- **Sync (2026-12-05):** the real Google popup sign-in was tested by hand by Harry on the PC and the iPad: works. If the popup fails on the iPad, check Safari → Settings → "Block Pop-ups" and the console's authorized domains. `npm audit` reports 4 "high" advisories in `@grpc/grpc-js`, pulled in by Firestore's **Node.js** build only (the browser bundle uses WebChannel/fetch), so they don't affect the site; revisit when Firebase updates the dependency.
- **Answer-length bias, the other way (fixed 2026-12-05, session 3):** fixing key-longest by shortening keys overshot in Postop (key-shortest 40%) and Admin (36%); 53 keys were lengthened again (facts unchanged) → 26% / 20%. The validator now also warns when the key is the single shortest option in > 30% of a category (`KEY_SHORTEST_MAX`). When fixing a batch, prefer lengthening distractors over shortening keys.
- Reported questions: _none yet_ (they live in the friend's browser; ask for an export).

## 12. How to resume

**Update 2026-12-06 (session 6, end):** **step 9 is DONE.** Every category is doubled, independently reviewed and live: **3,020 questions** (intraop 1,100, preop 400, anatomy 400, equipment 360, postop 240, admin 200, micro 160, pharm 160).

**Current state (2026-12-05, session 3, end):** **all 8 categories are live and reviewed** (1,510 questions, 139/139 ECO codes, ~964 cards, 323 cloze, 41 sets, full notes, 6 cases). Independent review of the six new categories + CASE-005/006: 16 parallel reviewers, ~1,900 items, ~62 minor fixes, 0 deletions, 0 major (see docs/review-log.md). The reviewers also found a real app bug (cloze matching stripped decimal points, so 45 matched 4.5), fixed with a unit test. Mock-exam PDFs now generate (every category has ≥ 3× its blueprint reviewed). **Sync is LIVE** (Harry added the 4 repo secrets 2026-12-05; redeployed; the live bundle contains the Firebase config). Still to confirm: a real Google sign-in on the PC and the iPad.

**Harry's 3 steps to switch sync on** (in order):
1. **Try it locally on the PC:** `npm run build && npm run preview`, open http://localhost:4173/#/settings → "Sign in with Google" → pick the account → it should say "Up to date". (Uses the real Firebase project via `.env.local`.)
2. **Add the 4 repo secrets** (GitHub → repo Settings → Secrets and variables → Actions → New repository secret), same names and values as `.env.local`: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`. Or from this folder, with the gh CLI: `grep ^VITE_ .env.local | while IFS== read k v; do gh secret set "$k" --body "$v"; done`.
3. **Deploy:** `git push origin main` (or re-run the workflow), `gh run watch`. Then on the live site sign in on the PC, then on the iPad (Safari) with the same account, and check that a question answered on one shows on the other (Settings → "Sync now" forces it). Then tell the friend: Settings → Sync across devices.
- Optional hardening: restrict the API key to HTTP referrers `bigh018.github.io/*` and `localhost:*` in Google Cloud Console → APIs & Services → Credentials (the key is visible in the built site by design; the Firestore rules protect the data).

**Rebrand (session 4):** BigH Study Tool name, logo and dark mode are **LIVE** (pushed 2026-12-05, deploy green, checked on the live site). **Harry confirmed the real Google sign-in works on the PC and the iPad** (2026-12-05), so sync is fully verified.

**Update 2026-12-10 (session 8):** steps 13 and 14 done: 16 disjoint mock exam PDFs on the Printables page, and the “Real” Mocks page (links to outside practice exams, §6.18). Nothing else queued; ask Harry.

**Update 2026-12-06 (session 7, end):** **the roadmap is complete.** Steps 10–12 are done: **18 reviewed diagrams** in the notes and the notes PDFs, live, at least one per category (Preop 3, Intraop 3, Anatomy 2, Equipment 2, Micro 2, Postop 2, Admin 2, Pharm 2). Remaining notes are tables and lists that read fine as text; more diagrams are optional. **Exact next step for Claude:** nothing is queued; ask Harry. Ideas: more diagrams (same routine: draw only facts in the reviewed notes, check fit with both fonts, one independent reviewer per diagram that is told the shapes' coordinates, apply + log, push); act on the friend's reports (Settings → Reports export); have Harry try the notes PDFs in GoodNotes. If more questions are ever wanted, the per-batch routine that worked in session 6: dump existing stems for the batch's codes (to avoid repeating facts), write the batch script, run `SHOW_LONGEST=1 node scripts/authoring/<b>.mjs content-batches`, check key-longest/shortest, `merge-batch --dry-run`, lengthen distractors, merge, commit; then slices of 40–60 in `content-batches/review-src/<cat>2-sN.json`, one reviewer subagent each (brief = CLAUDE.md + content-outline + slice, findings to `content-batches/review/<cat>2-rN.json`), `apply-review --category <cat>`, README tables, push, `gh run watch`. Everything else is live and done (no more case walkthroughs wanted). Reviewer notes worth a later look (passed, not fixed): PRE-Q-0139 gonadal shielding (AAPM 2019 moved away from routine shielding), near-duplicates EQP-Q-0002/0039 and ADM-Q-0025/0051, a few weak distractors (billing/appearance options) in Postop/Admin.

Useful commands: `npm run validate -- --verbose` (questions per ECO task), `npm run merge-batch`, `npm run apply-review`, and `npm run dev -- --host` (Harry reviews on the iPad). The per-ECO-task targets used for Intraop are in git history (commit ed6d075, §12); plan each new category's targets the same way, weighting the high-yield tasks.
