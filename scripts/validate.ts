// Content validator: `npm run validate`. Exits 1 if any ERROR is found (warnings don't fail).
// Stage 1 version: schema checks, IDs, ECO codes, required option rationales, counts, answer balance.
// Stage 3 extends: near-duplicate stems, key-length heuristics, stricter coverage gates.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES, CATEGORY_BY_ID } from '../src/config.ts';
import { ECO, ecoCategory } from '../src/eco.ts';
import type { CategoryId } from '../src/types.ts';

const ROOT = join(import.meta.dirname, '..');
const DATA = join(ROOT, 'src', 'data');

const errors: string[] = [];
const warnings: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`);

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const nonEmpty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

function readJson(file: string): unknown {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    err(file, `invalid JSON (${(e as Error).message})`);
    return undefined;
  }
}

const seenIds = new Map<string, string>();
function checkId(where: string, id: unknown, cat: CategoryId | null, type: string, pattern: RegExp) {
  if (!nonEmpty(id)) return err(where, 'missing id');
  if (!pattern.test(id)) err(where, `id "${id}" does not match ${pattern}`);
  if (cat && !id.startsWith(CATEGORY_BY_ID[cat].prefix + '-')) err(where, `id "${id}" should start with ${CATEGORY_BY_ID[cat].prefix}-`);
  const prev = seenIds.get(id);
  if (prev) err(where, `duplicate id "${id}" (also in ${prev})`);
  seenIds.set(id, `${type} ${where}`);
}

function checkSubtopic(where: string, sub: unknown, cat: CategoryId | null) {
  if (!nonEmpty(sub)) return err(where, 'missing subtopic');
  const owner = ecoCategory(sub);
  if (!owner) return err(where, `subtopic "${sub}" is not an ECO leaf code`);
  if (cat && owner !== cat) err(where, `subtopic "${sub}" belongs to ${owner}, not ${cat}`);
}

/** Shared MCQ checks for bank questions and case-step questions. Returns the key index or null. */
function checkMcq(where: string, q: Obj): number | null {
  if (!nonEmpty(q.stem)) err(where, 'missing stem');
  const opts = q.options;
  if (!Array.isArray(opts) || opts.length !== 4 || !opts.every(nonEmpty)) {
    err(where, 'options must be exactly 4 non-empty strings');
  } else {
    const norm = opts.map((o) => (o as string).trim().toLowerCase());
    if (new Set(norm).size !== 4) err(where, 'options are not unique');
    if (norm.some((o) => /^(all|none) of the above/.test(o))) warn(where, 'avoid "all/none of the above"');
  }
  const r = q.optionRationales;
  if (!Array.isArray(r) || r.length !== 4) err(where, 'optionRationales must have exactly 4 entries (one per option)');
  else r.forEach((x, i) => { if (!nonEmpty(x)) err(where, `missing rationale for option ${'ABCD'[i]}`); });
  if (!nonEmpty(q.explanation)) err(where, 'missing explanation');
  const a = q.answer;
  if (typeof a !== 'number' || ![0, 1, 2, 3].includes(a)) {
    err(where, 'answer must be 0–3');
    return null;
  }
  if (Array.isArray(r) && nonEmpty(r[a]) && !/^correct/i.test(r[a] as string)) warn(where, 'rationale for the keyed option should start with "Correct"');
  return a;
}

interface CatReport {
  questions: number; flashcards: number; cloze: number; match: number;
  keys: number[]; difficulty: number[]; covered: Set<string>;
}
const report = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, { questions: 0, flashcards: 0, cloze: 0, match: 0, keys: [0, 0, 0, 0], difficulty: [0, 0, 0], covered: new Set<string>() }]),
) as Record<CategoryId, CatReport>;

function arrayFile(dir: string, cat: CategoryId): Obj[] {
  const file = join(DATA, dir, `${cat}.json`);
  if (!existsSync(file)) return [];
  const data = readJson(file);
  if (!Array.isArray(data)) {
    err(`${dir}/${cat}.json`, 'must be a JSON array');
    return [];
  }
  return data.filter((x, i) => (isObj(x) ? true : (err(`${dir}/${cat}.json[${i}]`, 'not an object'), false))) as Obj[];
}

const stems = new Map<string, string>();

for (const { id: cat } of CATEGORIES) {
  const R = report[cat];

  // ---- questions
  for (const q of arrayFile('questions', cat)) {
    const where = `questions/${cat} ${q.id ?? '?'}`;
    checkId(where, q.id, cat, 'question', /^[A-Z]{3}-Q-\d{4}$/);
    if (q.category !== cat) err(where, `category "${q.category}" ≠ file category "${cat}"`);
    checkSubtopic(where, q.subtopic, cat);
    if (![1, 2, 3].includes(q.difficulty as number)) err(where, 'difficulty must be 1, 2 or 3');
    else R.difficulty[(q.difficulty as number) - 1]++;
    if (!nonEmpty(q.reference)) err(where, 'missing reference');
    const a = checkMcq(where, q);
    if (a != null) R.keys[a]++;
    R.questions++;
    if (nonEmpty(q.subtopic)) R.covered.add(q.subtopic);
    if (nonEmpty(q.stem)) {
      const k = q.stem.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      const prev = stems.get(k);
      if (prev) err(where, `duplicate stem (same as ${prev})`);
      stems.set(k, String(q.id));
    }
  }

  // ---- flashcards
  for (const f of arrayFile('flashcards', cat)) {
    const where = `flashcards/${cat} ${f.id ?? '?'}`;
    checkId(where, f.id, cat, 'flashcard', /^[A-Z]{3}-F-\d{4}$/);
    if (f.category !== cat) err(where, 'category mismatch');
    checkSubtopic(where, f.subtopic, cat);
    if (!['term', 'instrument', 'drug', 'fact', 'procedure'].includes(f.kind as string)) err(where, `bad kind "${f.kind}"`);
    if (!nonEmpty(f.front) || !nonEmpty(f.back)) err(where, 'front and back are required');
    R.flashcards++;
    if (nonEmpty(f.subtopic)) R.covered.add(f.subtopic);
  }

  // ---- cloze
  for (const c of arrayFile('cloze', cat)) {
    const where = `cloze/${cat} ${c.id ?? '?'}`;
    checkId(where, c.id, cat, 'cloze', /^[A-Z]{3}-C-\d{4}$/);
    if (c.category !== cat) err(where, 'category mismatch');
    checkSubtopic(where, c.subtopic, cat);
    if (!nonEmpty(c.text) || c.text.split('___').length !== 2) err(where, 'text must contain exactly one "___"');
    if (!Array.isArray(c.answers) || !c.answers.length || !c.answers.every(nonEmpty)) err(where, 'answers must be a non-empty array of strings');
    R.cloze++;
    if (nonEmpty(c.subtopic)) R.covered.add(c.subtopic);
  }

  // ---- match / sort sets
  for (const m of arrayFile('match', cat)) {
    const where = `match/${cat} ${m.id ?? '?'}`;
    checkId(where, m.id, cat, 'match', /^[A-Z]{3}-M-\d{3}$/);
    if (m.category !== cat) err(where, 'category mismatch');
    checkSubtopic(where, m.subtopic, cat);
    if (!nonEmpty(m.title) || !nonEmpty(m.instructions)) err(where, 'title and instructions are required');
    if (m.kind === 'match') {
      const pairs = m.pairs;
      if (!Array.isArray(pairs) || pairs.length < 3 || pairs.length > 8) err(where, 'match sets need 3–8 pairs');
      else {
        const ids = new Set<string>();
        for (const p of pairs as Obj[]) {
          if (!nonEmpty(p.id) || !nonEmpty(p.left) || !nonEmpty(p.right)) err(where, 'each pair needs id, left, right');
          if (ids.has(p.id as string)) err(where, `duplicate pair id ${p.id}`);
          ids.add(p.id as string);
        }
        if (new Set((pairs as Obj[]).map((p) => p.right)).size !== pairs.length) err(where, 'right-hand values must be unique');
      }
    } else if (m.kind === 'sort') {
      const buckets = Array.isArray(m.buckets) ? (m.buckets as Obj[]) : [];
      const items = Array.isArray(m.items) ? (m.items as Obj[]) : [];
      if (buckets.length < 2 || buckets.length > 4) err(where, 'sort sets need 2–4 buckets');
      if (items.length < 4 || items.length > 12) err(where, 'sort sets need 4–12 items');
      const bucketIds = new Set(buckets.map((b) => b.id));
      for (const it of items) {
        if (!nonEmpty(it.id) || !nonEmpty(it.label)) err(where, 'each item needs id and label');
        if (!bucketIds.has(it.bucket)) err(where, `item ${it.id} references unknown bucket "${it.bucket}"`);
      }
      for (const b of buckets) if (!items.some((it) => it.bucket === b.id)) warn(where, `bucket "${b.id}" has no items`);
    } else err(where, `kind must be "match" or "sort"`);
    R.match++;
    if (nonEmpty(m.subtopic)) R.covered.add(m.subtopic);
  }
}

// ---- cases
const caseDir = join(DATA, 'cases');
let caseCount = 0;
if (existsSync(caseDir)) {
  for (const file of readdirSync(caseDir).filter((f) => f.endsWith('.json'))) {
    const c = readJson(join(caseDir, file));
    if (!isObj(c)) continue;
    const where = `cases/${file}`;
    checkId(where, c.id, null, 'case', /^CASE-\d{3}$/);
    if (file !== `${String(c.id).toLowerCase()}.json`) warn(where, `file name should be ${String(c.id).toLowerCase()}.json`);
    for (const k of ['title', 'specialty', 'summary']) if (!nonEmpty(c[k])) err(where, `missing ${k}`);
    if (!Array.isArray(c.categories) || !c.categories.every((x) => x in CATEGORY_BY_ID)) err(where, 'categories must be valid category ids');
    if (!Array.isArray(c.steps) || c.steps.length < 3) err(where, 'needs at least 3 steps');
    else (c.steps as Obj[]).forEach((s, i) => {
      const w = `${where} step ${s.id ?? i + 1}`;
      if (!nonEmpty(s.title) || !nonEmpty(s.narrative)) err(w, 'title and narrative are required');
      checkSubtopic(w, s.subtopic, null);
      if (!isObj(s.question)) err(w, 'missing question');
      else checkMcq(w, s.question);
    });
    caseCount++;
  }
}

// ---- report
const pad = (s: string | number, n: number) => String(s).padEnd(n);
const lpad = (s: string | number, n: number) => String(s).padStart(n);
console.log('\nCST content validation\n');
console.log(`${pad('Category', 14)}${lpad('Questions', 12)}${lpad('Cards', 7)}${lpad('Cloze', 7)}${lpad('Match', 7)}${lpad('ECO covered', 13)}   Keys A/B/C/D      Diff 1/2/3`);
let totQ = 0, totTarget = 0, totCov = 0, totLeaf = 0;
for (const c of CATEGORIES) {
  const R = report[c.id];
  const leaves = ECO[c.id].length;
  totQ += R.questions; totTarget += c.bankTarget; totCov += R.covered.size; totLeaf += leaves;
  console.log(
    `${pad(c.id, 14)}${lpad(`${R.questions}/${c.bankTarget}`, 12)}${lpad(R.flashcards, 7)}${lpad(R.cloze, 7)}${lpad(R.match, 7)}${lpad(`${R.covered.size}/${leaves}`, 13)}   ${pad(R.keys.join('/'), 17)} ${R.difficulty.join('/')}`,
  );
  if (R.questions >= 20) {
    R.keys.forEach((k, i) => {
      const pct = (k / R.questions) * 100;
      if (Math.abs(pct - 25) > 5) warn(`questions/${c.id}`, `answer ${'ABCD'[i]} is keyed ${pct.toFixed(0)}% (target 25% ±5)`);
    });
  }
}
console.log(`${pad('TOTAL', 14)}${lpad(`${totQ}/${totTarget}`, 12)}${' '.repeat(21)}${lpad(`${totCov}/${totLeaf}`, 13)}`);
console.log(`Case walkthroughs: ${caseCount}\n`);

for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
