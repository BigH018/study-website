<img src="public/brand/logo-96.webp" width="72" align="left" alt="">

# BigH Study Tool

**A free study site for the NBSTSA Certified Surgical Technologist (CST) exam**, built for one student with about 18 days to go. It uses spaced repetition, exam-weighted practice, realistic mock exams, and an honest readiness estimate against the real pass mark of **98 / 150**.

**Live site → https://bigh018.github.io/study-website/**

[![Deploy to GitHub Pages](https://github.com/BigH018/study-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/BigH018/study-website/actions/workflows/deploy.yml)

![Dashboard on desktop](docs/images/dashboard-desktop.png)

## At a glance

- **All 8 exam categories are live:** 3,020 original exam-style questions covering every task in the official outline, plus 964 flashcards, 323 fill-in-the-blank items, 41 match/sort games, full study notes and 6 case walkthroughs.
- **Eleven ways to study**, each built on a proven learning technique: a daily plan, practice questions, spaced review, flashcards, Explain It, fill in the blank, match & sort, case walkthroughs, mock exams, study notes and printable PDF workbooks.
- **Knows how ready you are:** a readiness score out of 150, shown against the 98 pass mark, plus per-category stats and a mock exam score chart.
- **Plans each day for you** from the days left: due reviews, weakest areas, new questions, and mock exams at the right time.
- **Sign in with Google** (optional) to keep the PC and iPad in sync.
- **Dark mode** with a one-tap switch.
- **Made for desktop and iPad:** keyboard shortcuts on the PC, and touch and Apple Pencil gestures on the iPad.
- **No account needed.** Progress saves in the browser after every answer, and site updates never reset it.

> Screenshots show the live site with sample progress from a few days of study.

---

## Contents

- [The exam at a glance](#the-exam-at-a-glance)
- [What's covered](#whats-covered)
- [Study modes](#study-modes)
- [How the scheduling works](#how-the-scheduling-works)
- [Desktop, iPad and dark mode](#desktop-ipad-and-dark-mode)
- [Your progress and sync](#your-progress-and-sync)
- [Content and accuracy](#content-and-accuracy)
- [For developers](#for-developers)
- [Disclaimer](#disclaimer)

---

## The exam at a glance

| | |
|---|---|
| Questions | 175 (150 scored + 25 unscored pretest) |
| Time | 4 hours |
| Pass mark | **98 correct of 150 scored** |
| Syllabus | NBSTSA CST Examination Content Outline |

The site follows the **8 content areas of the official outline**, weighted the way the real exam is weighted:

| # | Category | Scored items on the exam | Questions on the site |
|---|---|---|---|
| 1 | Preoperative Care | 19 | 400 |
| 2 | Intraoperative Procedures | **68** | 1,100 |
| 3 | Postoperative Procedures | 10 | 240 |
| 4 | Administrative & Personnel | 7 | 200 |
| 5 | Equipment, Sterilization & Maintenance | 16 | 360 |
| 6 | Anatomy & Physiology | 18 | 400 |
| 7 | Microbiology | 6 | 160 |
| 8 | Surgical Pharmacology | 6 | 160 |

## What's covered

Every category is **live** and has been through an independent accuracy review.

| Category | Questions | Flashcards | Fill in the blank | Match / sort | Notes |
|---|---|---|---|---|---|
| Preoperative Care | 400 | 138 | 40 | 5 | Full |
| Intraoperative Procedures | 1,100 | 190 | 40 | 6 | Full |
| Postoperative Procedures | 240 | 80 | 40 | 5 | Full |
| Administrative & Personnel | 200 | 80 | 40 | 5 | Full |
| Equipment, Sterilization & Maintenance | 360 | 120 | 40 | 5 | Full |
| Anatomy & Physiology | 400 | 172 | 40 | 5 | Full |
| Microbiology | 160 | 84 | 43 | 5 | Full |
| Surgical Pharmacology | 160 | 100 | 40 | 5 | Full |
| **Total** | **3,020** | **964** | **323** | **41** | **8** |

**Case walkthroughs (6):** laparoscopic cholecystectomy, C-section, laparoscopic appendectomy, total knee arthroplasty, open inguinal hernia repair with mesh, total thyroidectomy.

**PDF workbooks:** a question workbook and a study-notes PDF for every category, plus **3 full 150-question mock exams** with no question repeated between them.

---

## Study modes

Each mode is built on a well-established study technique.

### Today's plan: a session planned for you

![Today's plan](docs/images/todays-plan-desktop.png)

Each day the site builds a session from how many days are left:
1. Items **due** for spaced review.
2. Questions from your **weakest** categories.
3. **New** questions, spread evenly over the remaining days so the whole bank gets covered.

It suggests a full **mock exam 13, 7 and 3 days before the exam**. The **last two days are review-only**: things you got wrong, flagged or guessed. One tap starts the session, and your place is saved as you go.

### Practice Questions (retrieval practice)

![Practice question with explanation on desktop](docs/images/practice-desktop.png)

- Exam-style, scenario-based questions. By default they're **mixed across categories in real exam proportions**. You can also pick one category, one outline task, or only unseen / wrong / flagged questions.
- **Before you see the answer, you say how sure you are**: *Sure*, *Unsure* or *Guess*. A correct guess is **never** counted as mastered.
- Feedback explains **why the right answer is right and why every wrong answer is wrong**, with a textbook reference.
- **Flag** a question to come back to it, or **Report** one that looks wrong.
- On a wide screen, the question sits on the left and the explanation on the right.

<p align="center">
  <img src="docs/images/practice-ipad-portrait-confidence.png" width="420" alt="Choosing confidence on iPad">
  <img src="docs/images/practice-ipad-portrait-feedback.png" width="420" alt="Feedback on iPad">
</p>
<p align="center"><em>iPad portrait: rate your confidence, then see the reasoning under every option.</em></p>

### Smart Review (spaced repetition)

![Smart review](docs/images/smart-review-desktop.png)

Questions and flashcards move through **Leitner boxes**, with gaps compressed for a short study window (see [scheduling](#how-the-scheduling-works)). Anything you miss comes back the same day.

### Flashcards (retrieval + spacing)

![Flashcards on iPad](docs/images/flashcards-ipad-landscape.png)

Terms, organisms, instruments, drugs and procedures. Flip the card, then rate it **Again / Hard / Good / Easy**. On iPad, **swipe right for Good and left for Again**, with a finger or Apple Pencil. On desktop, use **Space** to flip and **1–4** to rate. Study all cards, only those due, or only new ones, from one category or all of them.

### Explain It (elaboration)

![Explain It](docs/images/explain-it-desktop.png)

You're shown a question **with the answer already highlighted**. Type *why* it's right in your own words, compare with the model explanation, and mark yourself *Got it / Partly / Missed it*. It picks questions you've got wrong or guessed, and missed items go straight back into review.

### Fill in the Blank (cued recall)

<p align="center"><img src="docs/images/cloze-ipad-portrait.png" width="640" alt="Fill in the blank on iPad"></p>

Type the missing key fact. Matching is forgiving: capitals, punctuation, accepted alternatives and small typos are fine (above, "prin" is accepted for *prion*). **Numbers must be exact**, so 250 °F is not 270 °F, and 4.5 is not 45.

### Match & Sort (dual coding)

![Match & Sort on iPad](docs/images/match-sort-ipad-landscape.png)

Colour-coded games across all 8 categories: wound classes, organisms, instruments, sutures, drug classes, positions, traffic areas and more. **Drag** with mouse, finger or Pencil, or **tap a card, then tap where it goes**. Your best score is kept.

### Case Walkthroughs (concrete examples)

![Case walkthrough](docs/images/cases-desktop.png)

Step through a real procedure from setup to postop (counts, positioning and prep, the procedure, instrument passing, specimen, closing, dressing) with a question at each step. Six cases are available, and your place in each one is saved.

### Mock Exam (exam simulation)

![Mock exam with navigator](docs/images/mock-exam-desktop.png)

- **150 questions in the real exam's proportions**, or a 50-question half-size mock. Each mock prefers questions you haven't had in a previous mock.
- Timer options: real pace (206 min, the real exam's 4 h scaled to 150 questions), the full 4 h, or untimed.
- **The timer survives a refresh or closed tab.** Pause is available, with a reminder that the real exam has none.
- A question navigator, flag-for-review, and **no feedback until you submit**, just like test day. Navigation is hidden during the mock so it feels like the real thing.

![Mock exam results](docs/images/mock-results-desktop.png)

Results show your score against the pass mark (scaled for shorter mocks), a breakdown by category, and one-tap **"review my wrong answers"** and **"practice my wrong answers"**. Every mock is kept in **Mock results** and charted on the dashboard.

### Study Notes

![Study notes](docs/images/notes-desktop.png)

High-yield summaries for all 8 categories, with comparison tables and memory aids. Every section ends with **"Quiz me on this subtopic"**, which starts a practice session on exactly that outline task.

The notes include **original diagrams** for the topics that are easiest to learn as a picture: the instrument cycle (dirty → clean → sterile), surgical suite traffic areas, the sterile field of a gowned scrub and back table, positioning pressure points and nerves, wound classes I–IV, wound healing, common incisions, monopolar vs bipolar electrosurgery, sutures and needles, blood flow through the heart, the abdominal quadrants with the body planes, the Spaulding classes, waste sorting, quantitative blood loss, fire safety, radiation safety, spinal vs epidural anesthesia and dose math. Every category has at least one. They switch to dark colours in dark mode and are checked for accuracy like the rest of the content.

![Study notes diagram: positioning pressure points and nerves](docs/images/notes-diagram-desktop.png)

### Printables (PDF workbooks)

![Printables](docs/images/printables-desktop.png)

PDF workbooks for writing on in GoodNotes with an Apple Pencil:
- **Question workbooks** (one per category): A–D bubbles to circle and space to write, the answer key and every explanation at the back, and tap-through links from each question to its answer and back.
- **Study-notes PDFs** (one per category) with bookmarks for every section, and the notes diagrams drawn as sharp vectors you can zoom into.
- **16 full 150-question mock exams**, in exam proportions, with no question repeated between any of them (2,400 different questions; the count grows automatically with the question bank).

They're generated from the same reviewed content as the site, so a correction fixes both. On the iPad: open a PDF, tap Share, then "Open in GoodNotes".

### “Real” Mocks (practice exams from other websites)

Every question on this site is original. For practice with questions written by other people, the **“Real” Mocks** page links to outside practice exams. For each one it shows where it was found, what it costs, how many questions it has, whether the answers are explained, and an honest warning about quality where needed. It includes the NBSTSA's 5 official sample questions, its paid full-length practice exam, free question sets (PracticeQuiz, OpenExamPrep, Mometrix, Practice Test Geeks), free trials (Pocket Prep, BoardVitals) and full-length exams that are free through many libraries (LearningExpress). They are links only: those questions belong to their publishers and are never copied here.

---

## How the scheduling works

**Leitner boxes**, compressed for an 18-day window:

| Box | Next review |
|---|---|
| 1 | Same day |
| 2 | 1 day |
| 3 | 3 days |
| 4 | 6 days |
| 5 | **Mastered** |

| Your answer | What happens |
|---|---|
| Wrong | Back to box 1 |
| Right + *Sure* | Up one box (can reach Mastered) |
| Right + *Unsure* | Up one box, but stops at box 4 |
| Right + *Guess* | Stays put, never Mastered |

Flashcards: *Again* → box 1, *Hard* → same box, *Good* → up one, *Easy* → up two.

**Readiness estimate.** Your latest answer to each question gives an accuracy per category. Those are weighted by how many exam questions each category has, giving a score out of 150. It's blended with any mock exam taken in the last 7 days and shown against the 98 pass mark (red below 90, amber 90–104, green 105 and up).

---

## Desktop, iPad and dark mode

The site is designed for a **desktop browser** and a **13" iPad Pro in Safari**, in landscape or portrait.

**Keyboard shortcuts (desktop).** Hints appear on screen.

| Where | Keys |
|---|---|
| Questions | **1–4** or **A–D** to answer · **S / U / G** = Sure / Unsure / Guess · **Enter** = next · **F** = flag |
| Flashcards | **Space** = flip · **1–4** = Again / Hard / Good / Easy |
| Mock exam | **1–4 / A–D** · **← →** move · **Enter** next · **F** flag · **N** navigator |
| Explain It | **1 / 2 / 3** = Got it / Partly / Missed it |
| Fill in the blank | **Enter** = check, then next |

**iPad.** All gestures work with touch **and Apple Pencil**: swipe flashcards, drag in Match & Sort, or tap to place. Tip: in Safari, use **Share → Add to Home Screen** to open it like an app, with its own icon.

**Dark mode.** Tap the moon / sun in the top bar to switch. **Settings → Appearance** also has *Match device*, which follows the PC's or iPad's own light/dark setting. The choice is saved on each device.

<p align="center">
  <img src="docs/images/dashboard-desktop-dark.png" width="49%" alt="Dashboard in dark mode">
  <img src="docs/images/practice-desktop-dark.png" width="49%" alt="Practice question in dark mode">
</p>

---

## Your progress and sync

- Progress is saved **in your browser on that device** after every answer. No account is needed.
- Unfinished sessions and mock exams **resume where you left off**.
- Updates to the site **never reset your progress**.

**Optional: sign in with Google** to keep your PC and iPad in step.

<p align="center"><img src="docs/images/sync-card.png" width="640" alt="Sync across devices in Settings"></p>

- In **Settings → Sync across devices**, sign in with the same Google account on each device.
- Progress is still saved on each device first. Signed in, it also syncs to a private copy that **only your Google account can read**.
- Answers from two devices are **merged, never overwritten**, and a device that was offline catches up when it's back online. A cloud icon in the top bar shows the sync status.
- Unfinished sessions stay on the device where they started.

**Backups and reports.**
- **Settings → Export progress** downloads a backup file. **Import** loads it on another device, which is useful if you'd rather not sign in.
- **Report** any question that looks wrong. Your reports are listed in Settings and can be exported.

**Settings** also has the exam date (the countdown, daily plan and readiness all use it), the mock timer, and the daily limit for new questions.

---

## Content and accuracy

- **All content is original.** Nothing is copied from commercial question banks or practice tests.
- The syllabus is the **NBSTSA CST Examination Content Outline**. Each item is tagged with the outline task it covers ([summary](docs/content-outline.md)), and all 139 tasks have questions.
- Questions are **scenario-based**. Every option has a written reason, and correct answers are spread evenly across A–D. The correct answer is rarely the longest or the shortest option, so test-taking tricks don't work.
- **Independent accuracy review.** Before a category went live, every item was checked by a separate reviewer acting as a strict CST instructor: is the key correct, is there only one defensible answer, are the explanations accurate? Every finding and fix is recorded in the [review log](docs/review-log.md). Only reviewed content appears on the live site.

---

## For developers

**Stack:**
- React 19
- Vite
- TypeScript
- Tailwind CSS 4 (class-based dark mode)
- React Router (hash routing for GitHub Pages)
- react-markdown
- dnd-kit
- Firebase Auth + Firestore (optional sync, loaded only when used)
- PDFKit (PDF workbooks)
- Playwright

There's no server of its own. Progress lives in `localStorage`. Optional Google sign-in syncs it through Firebase (Auth + one Firestore document per account, owner-only [rules](firestore.rules)). The Firebase web config comes from `VITE_FIREBASE_*` env vars (see [`.env.example`](.env.example)); without them the build simply has no sign-in.

```bash
npm install
npm run dev -- --host     # dev server; also reachable from an iPad on the same Wi-Fi
```

In dev mode, **unreviewed content is visible** with an amber "Unreviewed" badge. The production build hides it.

| Command | What it does |
|---|---|
| `npm run build` | Type-check and production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |
| `npm run validate` | Check all content: schemas, outline coverage, required explanations, A–D balance, near-duplicates, answer-length bias, review stamps |
| `npm test` | Unit tests for the study logic (scheduling, daily plan, scoring, matching, storage migration, sync merging) |
| `npm run test:e2e` | Playwright tests on desktop and iPad viewports in Chromium and WebKit (first run `npx playwright install chromium webkit`) |
| `npm run test:sync` | Sync tests: two simulated devices against the Firebase emulators (needs Java 11+) |
| `npm run pdfs` | Build the PDF workbooks, notes PDFs and mock exam PDFs from reviewed content |
| `npm run merge-batch -- <file>` | Add a batch of new content; it's validated against the whole bank first |
| `npm run apply-review -- --category <cat> <findings.json>` | Apply accuracy-review findings, stamp items as reviewed, and log them |

**Project layout**

```
src/data/<type>/<category>.json   questions, flashcards, cloze, match sets (one file per category)
src/data/cases/                   case walkthroughs
src/notes/<category>.md           study notes
src/lib/                          scheduling, daily plan, scoring, matching, sync merging, theme, content loading
src/sync/                         Google sign-in + cloud sync (Firebase, loaded only when used)
src/pages/, src/components/       the app
public/svg/                        notes diagrams (original SVGs, embedded in the notes and the notes PDFs)
scripts/                          validator, batch merge, review tools, PDF generator
public/brand/                     logo and home-screen icon
docs/                             content outline summary, review log, screenshots
```

**Deployment.** Every push to `main` runs validation, tests, the PDF build and the site build in GitHub Actions, then publishes to GitHub Pages ([workflow](.github/workflows/deploy.yml)).

Detailed design notes, data schemas and the full project log are in [`CLAUDE.md`](CLAUDE.md).

---

## Disclaimer

This is an independent, non-commercial study aid. It is **not affiliated with or endorsed by the NBSTSA** or any professional association. "CST" and "NBSTSA" are used only to describe the exam this site helps students prepare for. Always check current exam details at [nbstsa.org](https://www.nbstsa.org/), and follow your program's instruction and your facility's policies in practice.
