# Content authoring scripts

Throwaway generators for question batches (see CLAUDE.md §9 "How content is authored").
The JSON in `src/data` is the source of truth; these only produce batch files.

- `lib.mjs`: `author(category, { outDir, stateFile, initialKeys })` → `{ q, write }`. It balances keys A–D across batches using a running tally in `stateFile`, and prints key-longest % and difficulty per batch.
- `intraop-bN.mjs`: one script per Intraop batch (merged; kept for reference). b1 = I.B.1 ×25, I.B.2 ×15, I.B.4 ×24.
- `SHOW_LONGEST=1 node scripts/authoring/<batch>.mjs content-batches` lists each question whose key is the unique longest option and by how many characters, so you can lengthen a distractor (facts unchanged) before merging.

Run from the repo root:

```bash
node scripts/authoring/intraop-b1.mjs content-batches
npm run merge-batch -- content-batches/intraop-b1.json --dry-run   # check, then run without --dry-run
```

The state file `content-batches/intraop-state.json` is gitignored. Delete it to restart key balancing from the current category totals, and pass the current A–D key counts as `initialKeys` (intraop currently 0/1/1/1 from INT-Q-0001..0003).
