# Content authoring scripts

Throwaway generators for question batches (see CLAUDE.md §9 "How content is authored").
The JSON in `src/data` is the source of truth; these only produce batch files.

- `lib.mjs`: `author(category, { outDir, stateFile, initialKeys })` → `{ q, write }`. It balances keys A–D across batches using a running tally in `stateFile`, and prints key-longest % and difficulty per batch.
- `intraop-b1.mjs` … `intraop-b9.mjs`: the nine Intraop question batches (all merged; kept for reference, e.g., to see the wording conventions).
- `intraop-b10.mjs` … `intraop-b18.mjs`: the bank-doubling batches (roadmap step 9), 550 new Intraop questions (INT-Q-0551…1100), each ECO task doubled. Each file lists its tasks and counts in its header comment.
- `intraop-cards.mjs`, `intraop-cloze-match.mjs`: Intraop flashcards, cloze and match/sort sets (one batch file per type; merge each with `merge-batch`).
- `intraop-cases.mjs`: writes CASE-003 and CASE-004 straight to `src/data/cases/` (cases aren’t merged with `merge-batch`).
- `lib.mjs` refuses to write a batch while any explanation is under 40 characters, and lists them all.
- `SHOW_LONGEST=1 node scripts/authoring/<batch>.mjs content-batches` lists each question whose key is the unique longest option and by how many characters, so you can lengthen a distractor (facts unchanged) before merging.

Run from the repo root:

```bash
node scripts/authoring/intraop-b1.mjs content-batches
npm run merge-batch -- content-batches/intraop-b1.json --dry-run   # check, then run without --dry-run
```

The state file `content-batches/intraop-state.json` is gitignored. Delete it to restart key balancing from the current category totals, and pass the current A–D key counts as `initialKeys` (intraop currently 0/1/1/1 from INT-Q-0001..0003).
- `apply-case-review.py`: applies reviewer findings for case steps (ids like `CASE-003:s2`, fields relative to the step), stamps `reviewed` on fully covered cases and logs to docs/review-log.md. `npm run apply-review` handles everything else.
