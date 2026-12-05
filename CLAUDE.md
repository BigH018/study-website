# CLAUDE.md — CST Exam Study Site

> **Resuming?** Read §12 "How to resume" first, then §10 for status.
> **Rule:** at the end of every stage, and before ending any session, update this file: tick tasks (§10), update the file map (§4), content counts (§10), known issues (§11) and the next step (§12). Never let it go stale.
> **Working agreement:** build in stages (order in §10, changed 2026-12-05) and **stop to check in with Harry after each stage**. Don't start the next stage without the go-ahead. **At the end of every stage:** update this file, then **git commit** (Harry approved per-stage commits on 2026-12-05).

---

## 1. Project overview

- **What:** a free study website (a personal study tool, not a product) for one person (Harry's friend) preparing for the **NBSTSA Certified Surgical Technologist (CST)** exam.
- **Exam date:** `src/config.ts` `EXAM_DATE` (default **2026-12-23**) is the default. If the friend picks a date in Settings (`progress.settings.examDate`), that **overrides** it. The **effective exam date** (`getExamDate(progress)` = override ?? default) is what the countdown, Daily Plan and readiness all use. Never read `EXAM_DATE` directly in UI code. The project started on 2026-12-05, leaving about 18 days of study.
- **Goal:** pass the CST, i.e. **≥ 98 correct of 150 scored questions**. Every feature serves that goal: maximise retention of exam-weighted content in 18 days.
- **Hosting:** GitHub Pages, a public but unlisted link (no SEO and not linked anywhere; add `<meta name="robots" content="noindex">`). Repo: **github.com/BigH018/study-website** (public; `origin` remote). **Site URL: https://bigh018.github.io/study-website/** (LIVE since 2026-12-05; Microbiology is the first live category).
- **No backend.** All progress lives in the browser's `localStorage`. Export/import JSON moves it between devices.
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
| **react-markdown + remark-gfm** | Renders `src/notes/*.md`, including comparison tables. |
| **Charts are hand-rolled SVG** | One small line chart (mock scores) doesn't justify a charting library. |
| **Drag-and-drop:** `@dnd-kit/core` PointerSensor (mouse, touch **and Apple Pencil**, via pointer events) + KeyboardSensor, plus a **tap-to-select, tap-to-place** fallback | Works the same with mouse, finger and Pencil in Safari. Tapping is always available. |
| **Flashcard swipe:** own pointer-event handler | No gesture library needed for left/right swipe. |
| **`tsx`** runs `scripts/*.ts` | The validation script imports the same `src/types.ts` and `src/config.ts`. |
| **GitHub Actions → Pages** | Each push to `main` runs validate, then pdfs (from Stage 4.5), then build, then deploys. |
| **PDF workbooks are generated from the same JSON content** (`scripts/generate-pdfs.ts`, Stage 4.5) | **One source of truth: nothing is written twice.** A fix to a question in `src/data/` fixes the website *and* the PDFs on the next deploy. PDFs are build output, never hand-edited. |
| **PDF library: `pdfkit`** (planned) | Supports what GoodNotes uses: outline/bookmarks (`doc.outline`), named destinations and internal `goTo` links (question ↔ answer), and embedded TTF fonts. Notes markdown is parsed with `remark-parse` + `remark-gfm` (the same GFM dialect the website renders). |

Non-goals: accounts, a server, analytics, or service-worker/PWA (maybe later, see §11).

## 4. File map

Legend: ✅ exists · 🔜 planned (stage). **Keep this accurate as files are added.**

```
CLAUDE.md                         ✅ this file: project memory
README.md                         ✅ public-facing overview (Harry, 2026-12-05): live link, deploy badge, coverage status, every study mode
                                     with screenshots, scheduling, shortcuts, progress/privacy, accuracy process, dev commands. No AI mentions.
                                     **Update the "What's covered" table whenever a category goes live.**
pictures/                         ✅ added by Harry 2026-12-05, NOT yet used or committed: ico.ico + miraikitsu-chibi-gojo.jpg.
                                     Assets for the final plan step, a website rebrand (§12 step 7). Don't use them before then
docs/images/*.png                 ✅ README screenshots, taken from the LIVE site with Playwright (desktop 1440×900 Chromium, iPad WebKit)
.gitignore                        ✅ node_modules, dist, .env, OS files, content-batches/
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
index.html                        ✅ Vite entry (noindex, viewport-fit, theme-color, favicon)
public/
  favicon.svg                     ✅ original app icon (teal tick)
  svg/                            🔜 S3 original diagrams (instruments, sterilization flow, etc.)
  pdfs/                           🔜 S4.5 GENERATED by `npm run pdfs` (gitignored; built in CI):
                                     cst-<cat>-questions.pdf ×8, cst-<cat>-notes.pdf ×8, cst-mock-exam-{1,2,3}.pdf,
                                     manifest.json (title, file, kind, category, pages, bytes, generatedAt) read by Printables
.github/workflows/deploy.yml      ✅ on push to main: npm ci → validate → test → build → upload-pages-artifact@v5 → deploy-pages@v5
                                     (checkout@v7, setup-node@v7 Node 24, configure-pages@v6). Stage 4.5 adds `npm run pdfs` before build
playwright.config.ts              ✅ E2E projects (desktop + iPad, Chromium + WebKit) and the two preview servers
tests/e2e/app.spec.ts             ✅ E2E: layout/overflow, two-column switch, practice + resume, keyboard, swipe (touch + pen),
                                     match tap/mouse-drag/pen-drag, mock (timer survives reload, navigator), cloze, case resume,
                                     review gate (data-driven: reads which categories have reviewed questions)
scripts/
  validate.ts                     ✅ CLI: prints the report from lib/validateCore.ts; `--verbose` adds per-ECO-task counts
  lib/validateCore.ts             ✅ all checks (schema, ids, ECO codes, required rationales + "Correct/Incorrect" wording,
                                     exact + near-duplicate stems (Jaccard ≥ 0.8), A–D balance ±5, key-longest ≤ 30%,
                                     difficulty mix 30/50/20 ±15, `reviewed` date, leftover "sample" tags, notes HTML + quiz links,
                                     coverage gate: every ECO task needs questions once a category reaches its target)
  tests/logic.test.ts             ✅ node:test unit tests for lib logic + storage migration (`npm test`)
  apply-review.ts                 ✅ `npm run apply-review -- --category <cat> [--date] [--dry-run] <findings.json>...`: applies the
                                     reviewer's exact fixes/deletes, stamps `reviewed`, adds the notes marker when every section
                                     was reviewed, validates (all-or-nothing), appends every finding to docs/review-log.md
  authoring/                      ✅ content generator scripts (see its README): lib.mjs key-balancing helper (SHOW_LONGEST=1 lists
                                     key-longest offenders; rejects explanations < 40 chars), intraop-b1…b9.mjs (questions),
                                     intraop-cards.mjs, intraop-cloze-match.mjs, intraop-cases.mjs (writes CASE-003/004 directly)
  merge-batch.ts                  ✅ `npm run merge-batch -- <batch.json> [--dry-run] [--report]`: one type + one category per batch;
                                     ids "auto" get the next free numbers; runs the full validator on the merged result and
                                     writes nothing if the batch has errors; writes the file sorted by id
  generate-pdfs.ts                🔜 S4.5 GoodNotes PDF workbooks from src/data + src/notes (`npm run pdfs`, §6.14)
  fonts/                          🔜 S4.5 embedded open-licence TTF (e.g. Noto Sans, OFL) for the PDFs (see §11 PDF notes)
src/
  main.tsx                        ✅ entry: StrictMode → HashRouter → ProgressProvider → App
  App.tsx                         ✅ routes; every page React.lazy-loaded (own chunk)
  index.css                       ✅ Tailwind import, brand colour tokens, .notes markdown styles
  config.ts                       ✅ EXAM_DATE, PASS_MARK, CATEGORIES (+ CATEGORY_BY_ID), MOCK_TIMER_MINUTES,
                                     LEITNER_INTERVALS, PLAN constants, effectiveExamDate(), effectiveMockTimer()
  types.ts                        ✅ all TS types (§5)
  eco.ts                          ✅ ECO leaf codes + short labels per category; ecoLabel(), ecoCategory()
  modes.ts                        ✅ study-mode registry (path, title, method, blurb, icon): drives Home grid + nav
  data/                           ✅ S1 sample content, tagged "sample" (see §10 counts)
    questions/<cat>.json             Question[]  (3 per category)
    flashcards/<cat>.json            Flashcard[] (3 per category)
    cloze/<cat>.json                 ClozeItem[] (3 per category)
    match/<cat>.json                 MatchSet[]  (1 per category)
    cases/case-00N.json              CaseWalkthrough, one per file (001 lap chole, 002 C-section, 003 lap appendectomy, 004 TKA)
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
  hooks/
    useProgress.ts                ✅ ProgressProvider { progress, update(fn), updateSettings, replace, examDate, saveError };
                                     saves on every change, syncs across tabs
    useContent.ts                 ✅ useAllContent(): all questions + flashcards with id maps
    useAsync.ts                   ✅ tiny loader hook (deps must be primitives; loading is derived)
    useStudyTimer.ts              ✅ active study time → studyLog (mounted in Layout; off on /settings)
    useNow.ts                     ✅ ticking clock + formatDuration (mock timer)
    useHotkeys.ts                 ✅ desktop shortcuts (ignores typing/dialogs/modifiers) + answerKeys() helper
  components/
    Layout.tsx                    ✅ top bar (countdown), sidebar ≥768px (desktop + iPad), legacy bottom tabs <768px; immersive during a mock
    StudyRunner.tsx               ✅ resumable mixed q/f session runner (Practice, Review, Plan, Flashcards), summary screen
    QuestionCard.tsx              ✅ stem + options (display-order mapping), reveal with per-option rationales, showKey mode
    ConfidencePicker.tsx          ✅ Sure / Unsure / Guess (tapping submits)
    Flashcard.tsx                 ✅ tap-to-flip 3D card + swipe (right = Good, left = Again) when flipped
    RatingButtons.tsx             ✅ Again / Hard / Good / Easy
    MatchGame.tsx                 ✅ match + sort engine: dnd-kit drag (pointer/keyboard) + tap-to-place, check, retry
    ReportButton.tsx, FlagButton.tsx  ✅ report dialog → progress.reports; persistent question flag
    ReadinessMeter.tsx, ScoreChart.tsx ✅ readiness bar vs 98; SVG mock score line with pass line
    ContinueBanner.tsx, Chips.tsx, Modal.tsx  ✅ resume card; pill radio group; bottom-sheet dialog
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
    Settings.tsx                     exam date, mock timer, daily new cap, export/import/reset, reports list + export
    Printables.tsx                   placeholder (route /printables; desktop sidebar + Home "More" row). S4.5: list PDFs from manifest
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
}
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
  - Exam date override.
  - Daily new-question cap.
  - Mock timer: "Real pace (206 min)" / "Full 4 hours (240 min)" / "Untimed".
  - **Export progress** (downloads `cst-progress-YYYY-MM-DD.json` = `{app:'cst-study', exportedAt, progress}`).
  - **Import** (validates, migrates, shows a summary, confirms, then replaces).
  - **Reset** (type RESET to confirm).
  - Reports export.

### 6.14 Printables: GoodNotes PDF workbooks (Stage 4.5): `scripts/generate-pdfs.ts`, `pages/Printables.tsx`
The friend annotates in GoodNotes on a 13" iPad Pro with an Apple Pencil. `npm run pdfs` writes to `public/pdfs/`, and the Printables page links them for download.

**Which PDFs:**
- One **question workbook per category** (8).
- **3 full mock exam PDFs**: 150 questions each in blueprint proportions (19/68/10/7/16/18/6/6), with **no question repeated across the three**.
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
- Sets are chosen deterministically with `seededRng` (fixed seeds 1/2/3) from reviewed questions, so they are stable between builds unless content changes.
- Each category needs at least 3× its blueprint count of reviewed questions (preop 57, intraop 204, postop 30, admin 21, equipment 48, anatomy 54, micro 18, pharm 18). The script fails loudly if short.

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
| `npm run test:e2e` | Playwright (`playwright.config.ts`, `tests/e2e/app.spec.ts`). Projects: desktop-chromium, desktop-webkit (1920×1080), ipad-portrait-webkit (1032×1376), ipad-landscape-webkit (1376×1032, touch). It builds twice: `dist-e2e` with `VITE_SHOW_UNREVIEWED=1` on :4174 for the flows, and a real production build in `dist-prodcheck` on :4175 for the review-gate test. Browsers: `npx playwright install chromium webkit` (one-time) |
| `npm test` | `tsx --test scripts/tests/*.test.ts`: node:test unit tests for the pure logic (Leitner, blueprint, cloze matching, daily plan phases, scoring, streak). Also proves those modules are Node-safe |
| `npm run validate` | `tsx scripts/validate.ts`: checks all content against schemas and rules (§9) and prints counts vs targets. Exits non-zero on errors (warnings don't fail) |
| `npm run pdfs` | *(Stage 4.5)* `tsx scripts/generate-pdfs.ts`: builds the GoodNotes PDF workbooks, notes PDFs and 3 mock-exam PDFs from reviewed content into `public/pdfs/` plus `manifest.json` (§6.14). Run before `npm run dev` to see them locally |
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

### Stages
- [x] **Stage 0: CLAUDE.md and syllabus** (2026-12-05)
  - [x] Fetched the NBSTSA ECO PDF; summary and subtopic codes in docs/content-outline.md
  - [x] Verified exam facts (175/150, 4 h, 98/150) against nbstsa.org
  - [x] CLAUDE.md written (this file); docs/review-log.md created
- [x] **Stage 1: Project setup** (2026-12-05)
  - [x] Scaffold Vite react-ts (Vite 8, React 19, TS 7); removed old static template files
  - [x] Tailwind v4, react-router-dom 7 (HashRouter), react-markdown + remark-gfm, @dnd-kit/core, tsx
  - [x] `config.ts`, `types.ts`, `eco.ts`, `modes.ts`, `lib/content.ts` lazy loaders, `lib/shuffle.ts`, `lib/dates.ts`, `lib/storage.ts` (basic)
  - [x] Layout and responsive nav; all 12 pages routed (several already usable on sample data, see §4)
  - [x] Sample data: 3 questions / 3 flashcards / 3 cloze / 1 match set per category, 2 cases, 8 note files
  - [x] Basic `npm run validate` (0 errors); `npm run build` and `npm run lint` clean
  - [x] Checked in headless Edge with phone emulation (390×844): every page fits with no horizontal overflow, no console errors; quiz, case step, flashcard flip and exam-date override all work
- [x] **Stage 2: Progress saving and study modes** (2026-12-05)
  - [x] storage.ts (versioned, migrate, export/import), useProgress (+ replace), progressOps.ts, useStudyTimer
  - [x] Dashboard (countdown, streak, today, time, category cards, readiness, plan card, chart, continue cards)
  - [x] Practice + Mixed mode with confidence; pools All/Unseen/Wrong/Flagged; subtopic filter; resume
  - [x] Smart Review (leitner.ts), re-queue wrong once
  - [x] Flashcards (flip, rate, swipe)
  - [x] Explain It
  - [x] Case Walkthroughs (saving + resume)
  - [x] Cloze (answerMatch.ts)
  - [x] Match & Sort (dnd-kit + tap fallback)
  - [x] Mock Exam + Results (timer survives refresh, pause, navigator, flags, immersive, review/practice wrong)
  - [x] Notes (markdown, quiz-me links) — done in S1
  - [x] Daily Plan (dailyPlan.ts, /plan)
  - [x] Report button + Settings (export/import/reset, reports, daily new cap)
  - [x] `npm test`: 20 unit tests pass; lint + build clean
  - [x] Browser E2E (headless Edge, 390×844): 31/31 checks pass, no console errors. Covered answer saving, reload → resume, flashcard rating, cloze, match tap-to-place, Explain It → box 1, case resume, mock timer surviving reload, navigator, submit → results, plan session, report, reset, and no horizontal overflow on any page
> **Stage order changed 2026-12-05** (exam is close, so ship early):
> 1. Device-scope changes → validator + merge-batch → **Microbiology end-to-end** → STOP for Harry's quality review.
> 2. After Micro is approved: Stage 4 review of Micro → **Stage 5 deploy** straight away, so the friend can start.
> 3. Remaining categories in exam-weight order: **Intraop → Preop → A&P → Equipment/Sterilization → Postop → Admin → Pharm**. Each one goes generate → Stage 4 review → PDFs (4.5) → redeploy. Only reviewed content goes live (§6.15).
> 4. Case walkthroughs and SVG diagrams are added alongside the categories they belong to.

- [x] **Step 1: device scope + validator + Microbiology** (2026-12-05). Harry approved Micro as the template for all categories.
  - [x] Large-screen layouts (container queries, two-column QuestionCard, wider pages, mock side navigator, two-column Match board, wide dashboard)
  - [x] Keyboard shortcuts + on-screen hints (§6.16)
  - [x] iPad: pointer capture for swipe, touch/Pencil-safe drag, no hover reliance (Tailwind v4 `hover:` only applies on hover-capable devices). Fixed: a touch swipe could swallow the next tap; tapping a placed card while another is selected now places the selected one
  - [x] Review gate: `reviewed` field, production filter, dev "Unreviewed" badge, Live / Coming soon on the dashboard (§6.15)
  - [x] Redeploy safety: `vite:preloadError` reload; migration tests for old and partial progress (`npm test`, 24 tests)
  - [x] Playwright E2E: desktop 1920×1080 + iPad 1032×1376 portrait/landscape, Chromium + WebKit (`npm run test:e2e`): 51 pass / 17 skipped by design
  - [x] Finish validator (near-dups, key-length bias, difficulty mix, rationale wording, `reviewed` format, notes links, coverage gate) + `merge-batch.ts`
  - [x] Samples kept as real content: untagged; all 24 pass the finished validator (none deleted); counted toward targets
  - [x] Microbiology end-to-end: 80/80 Q (all 6 ECO tasks; keys 20/20/20/20; difficulty 29/40/11; key-longest 31%), 84 cards, 43 cloze, 5 match/sort sets, full notes → **STOPPED for review**
- [ ] **Stage 3: Content generation** (remaining categories, in the order above)
  - [ ] scripts/validate.ts + merge-batch.ts
  - [ ] **Microbiology end-to-end** (questions, flashcards, cloze, match, notes), then **STOP for quality review**
  - [x] **Intraop** content complete (2026-12-05): 550 Q (all 29 ECO tasks), 190 cards, 40 cloze, 6 sets, full notes, CASE-003/004 → **STOPPED for Harry’s review**
  - [ ] Remaining 6 categories (Preop → A&P → Equipment → Postop → Admin → Pharm)
  - [ ] ~10 case walkthroughs
  - [ ] Original SVG diagrams
- [ ] **Stage 4: Accuracy review**: per category, **before** that category deploys, by independent reviewer subagents (§7). Every item checked; set `reviewed`; log in docs/review-log.md
  - [x] **Microbiology** (2026-12-05): 3 parallel reviewers (Q 1–40, Q 41–80, cards/cloze/sets/notes) covered 218 items. 201 passed, 15 fixed (all minor), 0 deleted, 2 notes sections fixed. Follow-up edits (no factual change): 4 distractors lengthened to bring key-longest to ≤ 30%, and 12 references corrected (1999 CDC / 2013 ASHP). **Everything is stamped `reviewed: 2026-12-05`; Micro is live in production builds.**
  - [ ] Intraop · Preop · A&P · Equipment · Postop · Admin · Pharm (each before it deploys)
  - [ ] Add the review marker to content types plus validator support (see §11 PDF notes), and set it on every item that passes
- [ ] **Stage 4.5: GoodNotes PDF workbooks** (after Stage 4; spec in §6.14)
  - [x] Printables page placeholder routed (`/printables`, sidebar + Home "More") (2026-12-05)
  - [ ] Add `pdfkit`, `remark-parse`, embedded TTF font; `npm run pdfs` script entry
  - [ ] `scripts/generate-pdfs.ts`: 8 category question workbooks (questions, then answer key with rationales)
  - [ ] Question ↔ answer internal links, PDF outline/bookmarks, header colour band, page numbers, Letter portrait, 11–12 pt
  - [ ] 3 mock-exam PDFs (150 Qs, blueprint proportions, disjoint sets, seeded)
  - [ ] 8 Study Notes PDFs from markdown
  - [ ] Only reviewed content included; `manifest.json`; `public/pdfs/` gitignored
  - [ ] Printables page lists PDFs from the manifest; check download → GoodNotes flow on iPad
  - [ ] Add the `npm run pdfs` step to the deploy workflow before build
- [x] **Stage 5: Deploy to GitHub Pages** (2026-12-05). Harry asked Claude to do the steps. Pages source was switched to GitHub Actions with `gh api -X PUT repos/BigH018/study-website/pages -f build_type=workflow`, then main was pushed. The first run passed (validate → test → build → deploy). Verified live in Chromium (desktop) and WebKit (iPad size): Micro shows as Live, no errors, `noindex` meta present. **Redeploy = commit + `git push origin main`** (then `gh run watch`).
  1. GitHub → repo **Settings → Pages → Build and deployment → Source: "GitHub Actions"**. On 2026-12-05 it was "Deploy from a branch" (legacy, main /), which serves the old template and makes `deploy-pages` fail.
  2. `git push origin main` (fast-forward; GitHub only had the initial template commit).
  3. Watch **Actions → "Deploy to GitHub Pages"** (about 2 min), then open the URL on the PC and the iPad.
- Original Stage 5 notes: right after Micro is approved and reviewed (vite base check, workflow with validate + test (+ pdfs once 4.5 exists) + build, user steps, final URL here). Redeploy after each later category

### Content counts (update after every batch)

| Category | Questions (current / target) | Flashcards (current / ~target) | Cloze (current / ~40) | Match sets | Notes | ECO leaf codes covered |
|---|---|---|---|---|---|---|
| preop | 3 / 200 | 3 / 120 | 3 / 40 | 1 | stub | 3 / 27 |
| intraop | 550 / 550 | 190 / 150 | 40 / 40 | 6 | ✓ full | 29 / 29 |
| postop | 3 / 120 | 3 / 80 | 3 / 40 | 1 | stub | 3 / 18 |
| admin | 3 / 100 | 3 / 80 | 3 / 40 | 1 | stub | 3 / 13 |
| equipment | 3 / 180 | 3 / 120 | 3 / 40 | 1 | stub | 3 / 8 |
| anatomy | 3 / 200 | 3 / 150 | 3 / 40 | 1 | stub | 3 / 33 |
| micro | **80 / 80** ✓ reviewed | 84 / 80 ✓ | 43 / 40 ✓ | 5 ✓ | ✓ full, reviewed | **6 / 6** |
| pharm | 3 / 80 | 3 / 100 | 3 / 40 | 1 | stub | 3 / 5 |
| **Total** | **648 / 1510** | **292 / ~1000** | **101 / 320** | **17** | **2 / 8 full** | **53 / 139** (question coverage) |

Case walkthroughs: 4 / ~10 (CASE-001 lap chole, CASE-002 C-section: 5 steps each, re-checked 2026-12-05, no changes; CASE-003 lap appendectomy, CASE-004 TKA: 9 steps each, from `scripts/authoring/intraop-cases.mjs`).
The 24 Stage 1 sample questions (and the sample cards, cloze, match sets and cases) **are kept as real content** (Harry, 2026-12-05). They count toward targets, must pass the finished validator (delete any that fail), and go through Stage 4 review like everything else.
Counts come from `npm run validate` (questions-only ECO coverage; `--verbose` lists questions per ECO task). **Reviewed:** all of Microbiology (80 Q, 84 cards, 43 cloze, 5 sets, notes). Everything else is unreviewed and hidden on the live site (§6.15).

### Session log
- **2026-12-05 (session 1):** Stage 0 done. ECO fetched (note: the PDF footer says "Effective 1/1/2023" although the file is `2024_CST_ECO.pdf`). Exam facts verified. Harry approved the 4 decisions (see §11) and per-stage commits. Stage 0 committed.
- **2026-12-05 (session 1, cont.):** Stage 1 done and committed. Tooling note: headless Edge's `--window-size` can't go below ~500px wide, so phone checks use a DevTools-protocol script with `Emulation.setDeviceMetricsOverride` (390×844, mobile). It lives in the session scratchpad only, so recreate it if needed.
- **2026-12-05 (session 1, cont.):** Harry added **Stage 4.5, GoodNotes PDF workbooks** (spec in §6.14, constraints in §11). The Printables placeholder page is routed. Stage order is unchanged: Stage 2 is next.
- **2026-12-05 (session 1, cont.):** Stage 2 done and committed. The E2E script (DevTools protocol, scratchpad only) drives every mode. Gotcha: stopping a backgrounded `vite preview` shell can leave the Vite process alive on :4173, so kill it by PID. Not yet tried on a real phone by Harry.
- **2026-12-05 (session 1, end):** Plan given to Harry (§12). Build-stage jargon removed from the UI and deployed. Started Intraop: authoring helper and batch 1 draft moved to `scripts/authoring/` (draft not merged; key-longest needs fixing). Session ended near the usage limit.
- **2026-12-05 (session 1, cont.):** Harry chose to **keep the repo public**. Commit history was rewritten locally to remove the "Co-Authored-By: Claude" trailers (backup tag `backup/before-trailer-strip`); **the force-push was blocked by the permission system, so Harry must run `git push --force-with-lease origin main`**. Added a comprehensive README with live-site screenshots. Micro notes now match the reviewed MIC-Q-0036 on handling heavy items (logged).
- **2026-12-05 (session 1, cont.):** **Deployed** at https://bigh018.github.io/study-website/. A live check found the notes review marker (an HTML comment) rendered as visible text; it is now stripped in `loadNotes`, with an E2E guard. Harry asked about making the repo private while keeping the link working (options in §11).
- **2026-12-05 (session 1, cont.):** Harry approved Micro as the template. New rules: key-longest ≤ 30% (validator warning), and Stage 4 reviews by independent subagents. **Micro reviewed and stamped**; `apply-review.ts` and the deploy workflow were added, and `base: './'` was verified under a sub-path. Fixed a bug where Practice didn't re-read `?cat=` when only the query changed (it now re-mounts on cat/sub change).
- **2026-12-05 (session 1, cont.):** Step 1 done: desktop/iPad layouts, shortcuts, review gate, Playwright (51 pass), finished validator + merge-batch, **Microbiology complete** (80 Q / 84 cards / 43 cloze / 5 sets / notes). Self-check fixed one ambiguous distractor (MIC-Q-0046 "Lahey clamp" → "Single-tooth tenaculum"). Stopped for Harry's review.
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
- Bundle size: intraop questions (~550) could be about 800 KB of raw JSON (≈200 KB gzipped). That's acceptable when lazy-loaded; split per subtopic if it becomes a problem.
- Possible later: PWA/offline caching; merge (rather than replace) on import.
- E2E: one unexplained failure in about 480 runs (2026-12-05, not reproducible). `retries: 1` is set, and Playwright reports a retried pass as **flaky**. Investigate if it shows up again.
- Reported questions: _none yet_ (they live in the friend's browser; ask for an export).

## 12. How to resume

**Current state (2026-12-05, end of session 2):** the site is **live** at https://bigh018.github.io/study-website/ with **Microbiology only** (reviewed). **Intraop content is complete but unreviewed** (hidden on the live site; visible with an "Unreviewed" badge in `npm run dev`). The app features are done except **Printables (PDFs)**. This is the plan Harry was given:

1. ✅ Remove build-stage jargon from user-facing text (done, deployed).
2. ✅ **Intraoperative Procedures content (done 2026-12-05, waiting on Harry’s quality review).** 550/550 questions over all 29 ECO tasks (keys 137/138/137/138, difficulty 143/300/107, key-longest 23.6%), 190 flashcards, 40 cloze, 6 match/sort sets, full notes, CASE-003 (lap appendectomy) and CASE-004 (TKA); CASE-001/002 re-checked. **EXACT NEXT STEP:** wait for Harry’s go-ahead (he reviews on the iPad with `npm run dev -- --host`). Then step 3.
3. After approval: independent review subagents (§7), then apply-review, then redeploy. Intraop is big (550 Q + 190 cards + 40 cloze + 6 sets + notes + 4 cases), so split it across about 8 parallel reviewers, e.g., Q by ID range ×6 (about 90 each), cards + cloze + sets ×1, notes + cases ×1 (CASE-001/002/003/004 are all intraop-tagged; review them here).
4. Build the PDF generator (Stage 4.5, §6.14) once Intraop is live; the first PDFs are Micro + Intraop.
5. Remaining categories in order: **Preop → A&P → Equipment → Postop → Admin → Pharm**. Each goes content + notes + cases → Harry's review → independent review → PDFs → redeploy. Original SVG diagrams where useful.
6. After each category goes live: update the README "What's covered" table and screenshots, and CLAUDE.md.
7. **Final step: website rebrand** (Harry, 2026-12-05). Use the files Harry put in `pictures/` (`ico.ico` → favicon, `miraikitsu-chibi-gojo.jpg` → branding imagery). Scope (name, colours, where the image appears) still to be agreed with Harry. Before it goes on the public site, confirm the image is OK to publish (§7 rule 8: no copied images), and keep the category colours and AA contrast.

**Intraop question targets per ECO task (sum 550, including the 3 existing):**

| Task | Target | Task | Target | Task | Target |
|---|---|---|---|---|---|
| I.B.1 aseptic/breaks | 25 | I.B.11 retractors | 12 | I.B.21 grafts | 12 |
| I.B.2 precautions | 15 | I.B.12 2nd scrub | 8 | I.B.22 specimens | 20 |
| I.B.3 anticipate steps | 67 | I.B.13 passing | 15 | I.B.23 drains/catheters | 18 |
| I.B.4 counts | 25 | I.B.14 sutures/needles/staplers | 35 | I.B.24 observe status | 10 |
| I.B.5 hemostatic agents | 15 | I.B.15 prepare/pass/cut suture | 12 | I.B.25 emergencies | 25 |
| I.B.6 meds/solutions | 20 | I.B.16 staplers | 10 | I.B.26 preventive actions | 12 |
| I.B.7 intraop assistance | 15 | I.B.17 hemostasis methods | 20 | I.B.27 drains to suction | 8 |
| I.B.8 incisions | 15 | I.B.18 irrigate/suction/sponge | 10 | I.B.28 dressings | 12 |
| I.B.9 instruments | 55 | I.B.19 monitor meds | 8 | I.B.29 casts/splints | 8 |
| I.B.10 specialty equipment | 30 | I.B.20 implants | 10 | | |

Batch progress: see §10 counts and `npm run validate -- --verbose` (questions per ECO task).
