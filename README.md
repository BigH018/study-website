<img src="public/brand/logo-96.webp" width="72" align="left" alt="">

# BigH Study Tool

**A free study site for the NBSTSA Certified Surgical Technologist (CST) exam**, built for one student with about 18 days to go. It uses spaced repetition, exam-weighted practice, realistic mock exams, and an honest readiness estimate against the real pass mark of **98 / 150**.

**Live site → https://bigh018.github.io/study-website/**

[![Deploy to GitHub Pages](https://github.com/BigH018/study-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/BigH018/study-website/actions/workflows/deploy.yml)

![Dashboard on desktop](docs/images/dashboard-desktop.png)

> **Content is released one category at a time.** Each category goes live only after an independent accuracy review. The dashboard shows what's **Live** and what's **Coming soon**.

---

## Contents

- [The exam at a glance](#the-exam-at-a-glance)
- [What's covered](#whats-covered)
- [Study modes](#study-modes)
- [How the scheduling works](#how-the-scheduling-works)
- [Desktop and iPad](#desktop-and-ipad)
- [Your progress](#your-progress)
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

| # | Category | Scored items on the exam | Question-bank target |
|---|---|---|---|
| 1 | Preoperative Care | 19 | 200 |
| 2 | Intraoperative Procedures | **68** | 550 |
| 3 | Postoperative Procedures | 10 | 120 |
| 4 | Administrative & Personnel | 7 | 100 |
| 5 | Equipment, Sterilization & Maintenance | 16 | 180 |
| 6 | Anatomy & Physiology | 18 | 200 |
| 7 | Microbiology | 6 | 80 |
| 8 | Surgical Pharmacology | 6 | 80 |

## What's covered

| Category | Status |
|---|---|
| Microbiology | **Live**: 80 questions, 84 flashcards, 43 fill-in-the-blank, 5 match/sort games, full study notes |
| Intraoperative Procedures | **Live**: 550 questions, 190 flashcards, 40 fill-in-the-blank, 6 match/sort games, full study notes, 4 case walkthroughs (lap chole, C-section, lap appendectomy, total knee) |
| Preoperative Care | **Live**: 200 questions, 138 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Anatomy & Physiology | **Live**: 200 questions, 172 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Equipment, Sterilization & Maintenance | **Live**: 180 questions, 120 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Postoperative Procedures | **Live**: 120 questions, 80 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Administrative & Personnel | **Live**: 100 questions, 80 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Surgical Pharmacology | **Live**: 80 questions, 100 flashcards, 40 fill-in-the-blank, 5 match/sort games, full study notes |
| Case walkthroughs | 6: lap chole, C-section, lap appendectomy, total knee, inguinal hernia repair, thyroidectomy |

All 1,510 questions are live and every task in the official outline is covered. Three full 150-question mock exams are available as PDFs.


---

## Study modes

Each mode is built on a well-established study technique.

### Today's plan: a session planned for you

![Today's plan](docs/images/todays-plan-desktop.png)

Each day the site builds a session from how many days are left:
1. Items **due** for spaced review.
2. Questions from your **weakest** categories.
3. **New** questions spread evenly over the remaining days.

It suggests a full **mock exam 13, 7 and 3 days before the exam**. The **last two days are review-only**: things you got wrong, flagged or guessed. One tap starts the session, and your place is saved as you go.

### Practice Questions (retrieval practice)

![Practice question with explanation on desktop](docs/images/practice-desktop.png)

- Exam-style, scenario-based questions. By default they're **mixed across categories in real exam proportions**, or you can pick one category, one outline task, or only unseen / wrong / flagged questions.
- **Before you see the answer, you say how sure you are**: *Sure*, *Unsure* or *Guess*. A correct guess is **never** counted as mastered.
- Feedback explains **why the right answer is right and why every wrong answer is wrong**, with a textbook reference.
- On a wide screen, the question sits on the left and the explanation on the right.

<p align="center">
  <img src="docs/images/practice-ipad-portrait-confidence.png" width="420" alt="Choosing confidence on iPad">
  <img src="docs/images/practice-ipad-portrait-feedback.png" width="420" alt="Feedback on iPad">
</p>
<p align="center"><em>iPad portrait: rate your confidence, then see the reasoning under every option.</em></p>

### Smart Review (spaced repetition)

![Smart review](docs/images/smart-review-desktop.png)

Questions and flashcards move through **Leitner boxes** with gaps compressed for a short study window (see [scheduling](#how-the-scheduling-works)). Anything you miss comes back the same day.

### Flashcards (retrieval + spacing)

![Flashcards on iPad](docs/images/flashcards-ipad-landscape.png)

Terms, organisms, instruments and drugs. Flip the card, then rate it **Again / Hard / Good / Easy**. On iPad, **swipe right for Good and left for Again**, with a finger or Apple Pencil. On desktop, use **Space** to flip and **1–4** to rate.

### Explain It (elaboration)

![Explain It](docs/images/explain-it-desktop.png)

You're shown a question **with the answer already highlighted**. Type *why* it's right in your own words, compare with the model explanation, and mark yourself *Got it / Partly / Missed it*. Missed items go straight back into review.

### Fill in the Blank (cued recall)

<p align="center"><img src="docs/images/cloze-ipad-portrait.png" width="640" alt="Fill in the blank on iPad"></p>

Type the missing key fact. Matching is forgiving: capitals, punctuation, accepted alternatives and small typos are fine. **Numbers must be exact**, so 250 °F is not 270 °F.

### Match & Sort (dual coding)

![Match & Sort on iPad](docs/images/match-sort-ipad-landscape.png)

Colour-coded games: wound classes, organisms, precautions, instruments and more. **Drag** with mouse, finger or Pencil, or **tap a card, then tap where it goes**.

### Mock Exam (exam simulation)

![Mock exam with navigator](docs/images/mock-exam-desktop.png)

- **150 questions in the real exam's proportions**, or a 50-question half-size mock.
- Timer options: real pace (206 min, the real exam's 4 h scaled to 150 questions), the full 4 h, or untimed.
- **The timer survives a refresh or closed tab.** Pause is available, with a reminder that the real exam has none.
- A question navigator, flag-for-review, and **no feedback until you submit**, just like test day.

![Mock exam results](docs/images/mock-results-desktop.png)

Results show your score against the pass mark (scaled for shorter mocks), a breakdown by category, and one-tap **"review my wrong answers"** and **"practice my wrong answers"**.

### Case Walkthroughs (concrete examples)

Step through a real procedure (setup → counts → procedure → specimen → closing → postop), with a question at each step. Cases appear as their categories go live.

### Study Notes

![Study notes](docs/images/notes-desktop.png)

High-yield summaries with comparison tables and memory aids. Every section ends with **"Quiz me on this subtopic"**.

### Printables

PDF workbooks for GoodNotes: questions with answer bubbles and room to write, the answer key and explanations at the back, and question ↔ answer links. They're generated from the same reviewed content as the site.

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

**Readiness estimate.** Your latest answer to each question gives an accuracy per category. Those are weighted by how many exam questions each category has, giving a score out of 150. It's blended with any mock exam taken in the last 7 days and shown against the 98 pass mark.

---

## Desktop and iPad

The site is designed for a **desktop browser** and a **13" iPad Pro in Safari**, in landscape or portrait.

**Keyboard shortcuts (desktop).** Hints appear on screen.

| Where | Keys |
|---|---|
| Questions | **1–4** or **A–D** to answer · **S / U / G** = Sure / Unsure / Guess · **Enter** = next · **F** = flag |
| Flashcards | **Space** = flip · **1–4** = Again / Hard / Good / Easy |
| Mock exam | **1–4 / A–D** · **← →** move · **Enter** next · **F** flag · **N** navigator |
| Explain It | **1 / 2 / 3** = Got it / Partly / Missed it |

**Dark mode.** Tap the moon / sun in the top bar to switch. **Settings → Appearance** also has *Match device*, which follows the PC's or iPad's own light/dark setting. The choice is saved on each device.

![Dark mode on desktop](docs/images/practice-desktop-dark.png)

**iPad.** All gestures work with touch **and Apple Pencil**: swipe flashcards, drag in Match & Sort, or tap to place. Tip: in Safari, use **Share → Add to Home Screen** to open it like an app.

---

## Your progress

- Progress is saved **in your browser on that device**, after every answer. No account is needed.
- **Optional: sign in with Google** (Settings → Sync across devices) to keep your PC and iPad in step. Progress is still saved on each device first; signed in, it also syncs to a private copy that only your Google account can read. Answers made on two devices are merged, never overwritten, and it catches up after being offline. Unfinished sessions stay on the device where they started.
- Unfinished sessions and mock exams **resume where you left off**.
- **Settings → Export progress** downloads a backup file. **Import** loads it on another device, which is useful if you'd rather not sign in.
- Updates to the site **never reset your progress**.
- **Report** any question that looks wrong. Your reports are listed in Settings and can be exported.

---

## Content and accuracy

- **All content is original.** Nothing is copied from commercial question banks or practice tests.
- The syllabus is the **NBSTSA CST Examination Content Outline**. Each item is tagged with the outline task it covers ([summary](docs/content-outline.md)).
- Questions are **scenario-based**. Every option has a written reason, and correct answers are spread evenly across A–D. The correct answer is rarely the longest option, so test-taking tricks don't work.
- **Independent accuracy review.** Before a category goes live, every item is checked by a separate reviewer, as a strict CST instructor would: is the key correct, is there only one defensible answer, are the explanations accurate? Every finding and fix is recorded in the [review log](docs/review-log.md). Only reviewed content appears on the live site.

---

## For developers

**Stack:**
- React 19
- Vite
- TypeScript
- Tailwind CSS 4
- React Router (hash routing for GitHub Pages)
- react-markdown
- dnd-kit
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
| `npm run validate` | Check all content: schemas, outline coverage, required explanations, A–D balance, near-duplicates, answer-length bias, review stamps |
| `npm test` | Unit tests for the study logic (scheduling, daily plan, scoring, matching, storage migration, sync merging) |
| `npm run test:e2e` | Playwright tests on desktop and iPad viewports in Chromium and WebKit (first run `npx playwright install chromium webkit`) |
| `npm run test:sync` | Sync tests: two simulated devices against the Firebase emulators (needs Java 11+) |
| `npm run merge-batch -- <file>` | Add a batch of new content; it's validated against the whole bank first |
| `npm run apply-review -- --category <cat> <findings.json>` | Apply accuracy-review findings, stamp items as reviewed, and log them |

**Project layout**

```
src/data/<type>/<category>.json   questions, flashcards, cloze, match sets (one file per category)
src/data/cases/                   case walkthroughs
src/notes/<category>.md           study notes
src/lib/                          scheduling, daily plan, scoring, matching, sync merging, content loading
src/sync/                         Google sign-in + cloud sync (Firebase, loaded only when used)
src/pages/, src/components/       the app
scripts/                          validator, batch merge, review tools
docs/                             content outline summary, review log, screenshots
```

**Deployment.** Every push to `main` runs validation, tests and the build in GitHub Actions, then publishes to GitHub Pages ([workflow](.github/workflows/deploy.yml)).

Detailed design notes, data schemas and the full project log are in [`CLAUDE.md`](CLAUDE.md).

---

## Disclaimer

This is an independent, non-commercial study aid. It is **not affiliated with or endorsed by the NBSTSA** or any professional association. "CST" and "NBSTSA" are used only to describe the exam this site helps students prepare for. Always check current exam details at [nbstsa.org](https://www.nbstsa.org/), and follow your program's instruction and your facility's policies in practice.
