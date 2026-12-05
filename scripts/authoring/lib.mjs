// Shared authoring helper (CLAUDE.md §9 "How content is authored").
// Questions are written key-first; keys are placed so A–D stay balanced across ALL batches of a category
// (running tally kept in a state file), distractors shuffled deterministically, rationale prefixes added.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

export function author(category, { outDir, stateFile, initialKeys = [0, 0, 0, 0] }) {
  mkdirSync(outDir, { recursive: true });
  const Q = [];
  const short = [];
  const q = (subtopic, difficulty, stem, opts, why, explanation, reference) => {
    if (opts.length !== 4 || why.length !== 4) throw new Error(`4 options/rationales needed: ${stem.slice(0, 60)}`);
    if (explanation.length < 40) short.push(explanation);
    Q.push({ subtopic, difficulty, stem, opts, why, explanation, reference });
  };
  function write(batchName) {
    if (short.length) throw new Error(['explanations < 40 chars:', ...short].join('\n  '));
    const state = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : { keys: initialKeys, batches: [], starts: {} };
    state.starts ??= {};
    if (state.batches.includes(batchName)) {
      // Regenerating the most recent batch (e.g. after rewording): roll the tally back to its start.
      if (state.batches.at(-1) !== batchName) throw new Error(`batch ${batchName} is not the latest; can't regenerate (state ${stateFile})`);
      state.keys = state.starts[batchName];
      state.batches.pop();
    }
    state.starts[batchName] = state.keys.slice();
    const r = rng(hash(batchName));
    const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    // Choose positions: always fill the currently least-used key position (ties random), then shuffle order.
    const counts = state.keys.slice();
    const positions = [];
    for (let i = 0; i < Q.length; i++) {
      const min = Math.min(...counts);
      const cands = [0, 1, 2, 3].filter((k) => counts[k] === min);
      const k = cands[Math.floor(r() * cands.length)];
      counts[k]++;
      positions.push(k);
    }
    const pos = shuffle(positions);
    let longest = 0;
    const items = Q.map((x, i) => {
      const order = shuffle([1, 2, 3]);
      order.splice(pos[i], 0, 0);
      const options = order.map((k) => x.opts[k]);
      const L = options.map((o) => o.length);
      if (L[pos[i]] === Math.max(...L) && L.filter((l) => l === L[pos[i]]).length === 1) longest++;
      return {
        id: 'auto', category, subtopic: x.subtopic, difficulty: x.difficulty, stem: x.stem, options, answer: pos[i],
        explanation: x.explanation,
        optionRationales: order.map((k) => (k === 0 ? 'Correct: ' : 'Incorrect: ') + x.why[k]),
        reference: x.reference,
      };
    });
    if (process.env.SHOW_LONGEST) {
      // List the questions whose key is the unique longest option, with how many chars a distractor must gain.
      Q.forEach((x, i) => {
        const L = x.opts.map((o) => o.length);
        const maxD = Math.max(L[1], L[2], L[3]);
        if (L[0] > maxD) console.log(`  #${i} ${x.subtopic} key+${L[0] - maxD}: ${x.stem.slice(0, 70)}`);
      });
    }
    const file = join(outDir, `${batchName}.json`);
    writeFileSync(file, JSON.stringify(items, null, 2));
    state.keys = counts;
    state.batches.push(batchName);
    writeFileSync(stateFile, JSON.stringify(state, null, 2));
    const per = {};
    for (const it of items) per[it.subtopic] = (per[it.subtopic] ?? 0) + 1;
    console.log(`${batchName}: ${items.length} Q → ${file}`);
    console.log(`  per task ${JSON.stringify(per)} · difficulty ${[1, 2, 3].map((d) => items.filter((x) => x.difficulty === d).length).join('/')} · key-longest ${longest} (${Math.round((longest / items.length) * 100)}%) · running keys ${counts.join('/')}`);
    return { file, longest, n: items.length };
  }
  return { q, write };
}
