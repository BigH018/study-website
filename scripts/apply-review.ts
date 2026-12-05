// Apply Stage 4 reviewer findings to a category, stamp `reviewed`, and log everything (CLAUDE.md §7 review process).
//
//   npm run apply-review -- --category micro [--date 2026-12-05] [--dry-run] findings1.json findings2.json ...
//
// Findings format (one entry per reviewed item, produced by the independent reviewer subagent):
//   { id, verdict: 'pass'|'fix'|'delete', severity, problem, fix: [{ field, new }] | null, basis }
//   field paths: "stem", "options[2]", "optionRationales[1]", "answer", "items[3].bucket", "pairs[1].right", ...
//   notes sections use id "notes#N" and field "notes" with new = { find, replace }.
// All-or-nothing: the result must pass the validator, otherwise nothing is written.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORY_BY_ID } from '../src/config.ts';
import type { CategoryId } from '../src/types.ts';
import { validateAll, type ContentType, type Obj, type Overrides } from './lib/validateCore.ts';

interface Finding {
  id: string;
  verdict: 'pass' | 'fix' | 'delete';
  severity?: string | null;
  problem?: string | null;
  fix?: { field: string; new: unknown }[] | null;
  basis?: string | null;
}

const ROOT = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = (name: string) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const cat = opt('--category') as CategoryId | undefined;
const date = opt('--date') ?? new Date().toISOString().slice(0, 10);
const dry = args.includes('--dry-run');
const files = args.filter((a) => !a.startsWith('--'));
if (!cat || !(cat in CATEGORY_BY_ID) || !files.length) {
  console.error('Usage: npm run apply-review -- --category <cat> [--date YYYY-MM-DD] [--dry-run] <findings.json>...');
  process.exit(2);
}

const findings: Finding[] = files.flatMap((f) => JSON.parse(readFileSync(f, 'utf8')) as Finding[]);
const seen = new Set<string>();
for (const f of findings) {
  if (seen.has(f.id)) throw new Error(`Duplicate finding for ${f.id}`);
  seen.add(f.id);
}

const TYPES: ContentType[] = ['questions', 'flashcards', 'cloze', 'match'];
const typeOfId = (id: string): ContentType | 'notes' => {
  if (id.startsWith('notes#')) return 'notes';
  const m = id.match(/-([QFCM])-/);
  if (!m) throw new Error(`Can't tell the type of ${id}`);
  return ({ Q: 'questions', F: 'flashcards', C: 'cloze', M: 'match' } as const)[m[1] as 'Q'];
};
const path = (t: ContentType) => join(ROOT, 'src', 'data', t, `${cat}.json`);
const data = Object.fromEntries(TYPES.map((t) => [t, existsSync(path(t)) ? (JSON.parse(readFileSync(path(t), 'utf8')) as Obj[]) : []])) as Record<ContentType, Obj[]>;
const notesPath = join(ROOT, 'src', 'notes', `${cat}.md`);
let notes = existsSync(notesPath) ? readFileSync(notesPath, 'utf8') : '';

/** Set a value at a path like "options[2]" or "items[3].bucket". */
function setPath(obj: Obj, field: string, value: unknown) {
  const parts = field.match(/[^.[\]]+/g);
  if (!parts) throw new Error(`Bad field "${field}"`);
  let cur: Record<string, unknown> | unknown[] = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    const next = (cur as Record<string, unknown>)[k];
    if (next === undefined || next === null || typeof next !== 'object') throw new Error(`Path "${field}" not found`);
    cur = next as Record<string, unknown>;
  }
  const last = parts.at(-1)!;
  if (Array.isArray(cur) && !(Number(last) < cur.length)) throw new Error(`Index out of range in "${field}"`);
  (cur as Record<string, unknown>)[last] = value;
}

const log: string[] = [];
let fixed = 0, deleted = 0, passed = 0, notesTouched = 0;
const errors: string[] = [];

for (const f of findings) {
  const t = typeOfId(f.id);
  if (t === 'notes') {
    if (f.verdict === 'fix') {
      for (const fx of f.fix ?? []) {
        const v = fx.new as { find: string; replace: string };
        if (!v?.find || !notes.includes(v.find)) { errors.push(`${f.id}: notes text to replace not found: ${JSON.stringify(v?.find)?.slice(0, 80)}`); continue; }
        notes = notes.replace(v.find, v.replace);
      }
      notesTouched++;
    }
    if (f.verdict !== 'pass') log.push(row(f));
    else passed++;
    continue;
  }
  const list = data[t];
  const idx = list.findIndex((x) => x.id === f.id);
  if (idx < 0) { errors.push(`${f.id}: not found in ${t}/${cat}.json`); continue; }
  if (f.verdict === 'delete') {
    list.splice(idx, 1);
    deleted++;
    log.push(row(f));
    continue;
  }
  if (f.verdict === 'fix') {
    for (const fx of f.fix ?? []) {
      try { setPath(list[idx], fx.field, fx.new); } catch (e) { errors.push(`${f.id}: ${(e as Error).message}`); }
    }
    fixed++;
    log.push(row(f));
  } else passed++;
  list[idx].reviewed = date;
}

// Anything in scope that the reviewer did not cover stays unreviewed (and hidden on the live site).
const unreviewed = TYPES.flatMap((t) => data[t].filter((x) => !x.reviewed).map((x) => String(x.id)));
const notesSections = (notes.match(/^## /gm) ?? []).length;
const notesReviewed = [...seen].filter((id) => id.startsWith('notes#')).length;
if (notes && notesReviewed >= notesSections && notesSections > 0) {
  notes = notes.replace(/^\s*<!--\s*reviewed:[^>]*-->\s*\n?/, '');
  notes = `<!-- reviewed: ${date} -->\n${notes}`;
}

const overrides: Overrides = {};
for (const t of TYPES) overrides[`${t}/${cat}`] = data[t];
const result = validateAll(ROOT, overrides);
const catErrors = result.errors.filter((e) => e.includes(`/${cat}`));
if (errors.length || catErrors.length) {
  for (const e of [...errors, ...catErrors]) console.log(`ERROR ${e}`);
  console.log('\nNothing written.');
  process.exit(1);
}
for (const w of result.warnings.filter((w) => w.includes(`/${cat}`))) console.log(`WARN  ${w}`);

console.log(`${cat}: ${passed} passed · ${fixed} fixed · ${deleted} deleted · notes sections fixed: ${notesTouched}`);
if (unreviewed.length) console.log(`Not covered by the review (stay hidden on the live site): ${unreviewed.join(', ')}`);
console.log(`Notes marker: ${notes.startsWith('<!-- reviewed:') ? 'set' : 'not set (not every section reviewed)'}`);

if (dry) {
  console.log('Dry run: nothing written.');
  process.exit(0);
}
for (const t of TYPES) if (data[t].length || existsSync(path(t))) writeFileSync(path(t), JSON.stringify(data[t], null, 2) + '\n');
if (notes) writeFileSync(notesPath, notes);

const logPath = join(ROOT, 'docs', 'review-log.md');
const entry = [
  `## ${date} — Stage 4 review: ${CATEGORY_BY_ID[cat].name} (independent reviewer subagent)`,
  '',
  `Reviewed ${findings.length} items: **${passed} passed, ${fixed} fixed, ${deleted} deleted**. All passing and fixed items were stamped \`reviewed: ${date}\`.${unreviewed.length ? ` Not covered: ${unreviewed.join(', ')}.` : ''}`,
  '',
  '| Item ID | Action | Severity | Problem found | Change made | Basis |',
  '|---|---|---|---|---|---|',
  ...(log.length ? log : ['| — | — | — | No problems found | — | — |']),
  '',
].join('\n');
let logText = readFileSync(logPath, 'utf8').replace('_No entries yet._\n', '').replace('_No entries yet._', '');
const marker = '---\n';
const at = logText.indexOf(marker);
logText = at >= 0 ? logText.slice(0, at + marker.length) + '\n' + entry + '\n' + logText.slice(at + marker.length).replace(/^\n+/, '') : logText + '\n' + entry;
writeFileSync(logPath, logText);
console.log(`Wrote ${cat} files and appended ${log.length} finding(s) to docs/review-log.md`);

function row(f: Finding): string {
  const cell = (s: unknown) => String(s ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const change = f.verdict === 'delete' ? 'Item deleted (id retired)'
    : (f.fix ?? []).map((x) => `\`${x.field}\` → ${typeof x.new === 'object' ? JSON.stringify(x.new) : String(x.new)}`).join('; ');
  return `| ${f.id} | ${f.verdict} | ${cell(f.severity)} | ${cell(f.problem)} | ${cell(change)} | ${cell(f.basis)} |`;
}
