// Content validation core (CLAUDE.md §7 content rules, §9 conventions). Used by:
//   scripts/validate.ts     — `npm run validate` (prints the report, exits 1 on errors)
//   scripts/merge-batch.ts  — validates a batch merged into a category before writing it
// Errors fail the build; warnings are advisory. Pure Node (fs) — no Vite APIs.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES, CATEGORY_BY_ID } from '../../src/config.ts';
import { ECO, ecoCategory } from '../../src/eco.ts';
import type { CategoryId } from '../../src/types.ts';

export type Obj = Record<string, unknown>;
export type ContentType = 'questions' | 'flashcards' | 'cloze' | 'match';

export interface CatReport {
  questions: number;
  reviewedQuestions: number;
  flashcards: number;
  cloze: number;
  match: number;
  keys: number[];
  difficulty: number[];
  keyLongest: number;
  keyShortest: number;
  covered: Set<string>; // leaf codes with ≥1 question
  coveredAny: Set<string>; // leaf codes with any content
  perLeaf: Map<string, number>; // questions per leaf
}

export interface ValidationResult {
  errors: string[];
  warnings: string[];
  report: Record<CategoryId, CatReport>;
  caseCount: number;
  notes: Record<CategoryId, 'missing' | 'unreviewed' | 'reviewed'>;
}

/** Optional overrides: validate these arrays instead of the files on disk (used by merge-batch). */
export type Overrides = Partial<Record<`${ContentType}/${CategoryId}`, Obj[]>>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const nonEmpty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const STOP = new Set('a an the of to in on for with and or is are was be by as at from that this which what during after before into your you how should most best first next when while'.split(' '));
export function stemTokens(stem: string): Set<string> {
  return new Set(stem.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
}
export function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}
export const NEAR_DUP = 0.8;
/** Max % of a category's questions where the key is the single longest option (Harry, 2026-12-05). */
export const KEY_LONGEST_MAX = 30;
/** Same check the other way: over-correcting key-longest can make the key the giveaway shortest option. */
export const KEY_SHORTEST_MAX = 30;

export function validateAll(root: string, overrides: Overrides = {}): ValidationResult {
  const DATA = join(root, 'src', 'data');
  const NOTES = join(root, 'src', 'notes');
  const errors: string[] = [];
  const warnings: string[] = [];
  const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
  const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`);
  const today = new Date().toISOString().slice(0, 10);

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
  function checkReviewed(where: string, item: Obj) {
    if (item.reviewed === undefined) return;
    if (typeof item.reviewed !== 'string' || !ISO_DATE.test(item.reviewed)) err(where, `reviewed must be "YYYY-MM-DD" (got ${JSON.stringify(item.reviewed)})`);
    else if (item.reviewed > today) err(where, `reviewed date ${item.reviewed} is in the future`);
  }
  function checkTags(where: string, item: Obj) {
    if (item.tags !== undefined && (!Array.isArray(item.tags) || !item.tags.every(nonEmpty))) err(where, 'tags must be an array of strings');
    if (Array.isArray(item.tags) && item.tags.includes('sample')) warn(where, 'still tagged "sample" (samples are real content now; remove the tag)');
  }

  /** Shared MCQ checks for bank questions and case-step questions. Returns the key index or null. */
  function checkMcq(where: string, q: Obj): number | null {
    if (!nonEmpty(q.stem)) err(where, 'missing stem');
    const opts = q.options;
    let lens: number[] | null = null;
    if (!Array.isArray(opts) || opts.length !== 4 || !opts.every(nonEmpty)) {
      err(where, 'options must be exactly 4 non-empty strings');
    } else {
      const norm = opts.map((o) => (o as string).trim().toLowerCase());
      if (new Set(norm).size !== 4) err(where, 'options are not unique');
      if (norm.some((o) => /\b(all|none|both) of the (above|options)\b/.test(o))) warn(where, 'avoid "all/none/both of the above"');
      lens = opts.map((o) => (o as string).length);
    }
    const r = q.optionRationales;
    if (!Array.isArray(r) || r.length !== 4) err(where, 'optionRationales must have exactly 4 entries (one per option)');
    else r.forEach((x, i) => { if (!nonEmpty(x)) err(where, `missing rationale for option ${'ABCD'[i]}`); });
    if (!nonEmpty(q.explanation)) err(where, 'missing explanation');
    else if ((q.explanation as string).length < 40) warn(where, 'explanation is very short (< 40 chars)');
    const a = q.answer;
    if (typeof a !== 'number' || ![0, 1, 2, 3].includes(a)) {
      err(where, 'answer must be 0–3');
      return null;
    }
    if (Array.isArray(r) && r.length === 4) {
      r.forEach((x, i) => {
        if (!nonEmpty(x)) return;
        if (i === a && !/^correct\b/i.test(x)) warn(where, `rationale for the key (${'ABCD'[i]}) should start with "Correct"`);
        if (i !== a && !/^incorrect\b/i.test(x)) warn(where, `rationale for distractor ${'ABCD'[i]} should start with "Incorrect"`);
        if (x.length < 25) warn(where, `rationale ${'ABCD'[i]} is very short; say WHY`);
      });
    }
    if (lens) (q as Obj).__keyLongest = lens[a] === Math.max(...lens) && lens.filter((l) => l === lens![a]).length === 1;
    if (lens) (q as Obj).__keyShortest = lens[a] === Math.min(...lens) && lens.filter((l) => l === lens![a]).length === 1;
    return a;
  }

  const report = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, {
      questions: 0, reviewedQuestions: 0, flashcards: 0, cloze: 0, match: 0, keys: [0, 0, 0, 0], difficulty: [0, 0, 0], keyLongest: 0, keyShortest: 0,
      covered: new Set<string>(), coveredAny: new Set<string>(), perLeaf: new Map<string, number>(),
    }]),
  ) as Record<CategoryId, CatReport>;

  function arrayFile(dir: ContentType, cat: CategoryId): Obj[] {
    const o = overrides[`${dir}/${cat}`];
    if (o) return o;
    const file = join(DATA, dir, `${cat}.json`);
    if (!existsSync(file)) return [];
    const data = readJson(file);
    if (!Array.isArray(data)) {
      err(`${dir}/${cat}.json`, 'must be a JSON array');
      return [];
    }
    return data.filter((x, i) => (isObj(x) ? true : (err(`${dir}/${cat}.json[${i}]`, 'not an object'), false))) as Obj[];
  }

  const stems: { id: string; tokens: Set<string>; exact: string }[] = [];

  for (const { id: cat } of CATEGORIES) {
    const R = report[cat];

    for (const q of arrayFile('questions', cat)) {
      const where = `questions/${cat} ${q.id ?? '?'}`;
      checkId(where, q.id, cat, 'question', /^[A-Z]{3}-Q-\d{4}$/);
      if (q.category !== cat) err(where, `category "${q.category}" ≠ file category "${cat}"`);
      checkSubtopic(where, q.subtopic, cat);
      if (![1, 2, 3].includes(q.difficulty as number)) err(where, 'difficulty must be 1, 2 or 3');
      else R.difficulty[(q.difficulty as number) - 1]++;
      if (!nonEmpty(q.reference)) err(where, 'missing reference');
      checkReviewed(where, q);
      checkTags(where, q);
      const a = checkMcq(where, q);
      if (a != null) R.keys[a]++;
      if (q.__keyLongest) R.keyLongest++;
      if (q.__keyShortest) R.keyShortest++;
      delete q.__keyLongest;
      delete q.__keyShortest;
      R.questions++;
      if (q.reviewed) R.reviewedQuestions++;
      if (nonEmpty(q.subtopic)) {
        R.covered.add(q.subtopic);
        R.coveredAny.add(q.subtopic);
        R.perLeaf.set(q.subtopic, (R.perLeaf.get(q.subtopic) ?? 0) + 1);
      }
      if (nonEmpty(q.stem)) {
        const exact = q.stem.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const tokens = stemTokens(q.stem);
        for (const s of stems) {
          if (s.exact === exact) err(where, `duplicate stem (same as ${s.id})`);
          else if (jaccard(tokens, s.tokens) >= NEAR_DUP) err(where, `near-duplicate stem of ${s.id} (word overlap ≥ ${NEAR_DUP * 100}%); rewrite one so they test different things`);
        }
        stems.push({ id: String(q.id), tokens, exact });
      }
    }

    for (const f of arrayFile('flashcards', cat)) {
      const where = `flashcards/${cat} ${f.id ?? '?'}`;
      checkId(where, f.id, cat, 'flashcard', /^[A-Z]{3}-F-\d{4}$/);
      if (f.category !== cat) err(where, 'category mismatch');
      checkSubtopic(where, f.subtopic, cat);
      checkReviewed(where, f);
      if (!['term', 'instrument', 'drug', 'fact', 'procedure'].includes(f.kind as string)) err(where, `bad kind "${f.kind}"`);
      if (!nonEmpty(f.front) || !nonEmpty(f.back)) err(where, 'front and back are required');
      R.flashcards++;
      if (nonEmpty(f.subtopic)) R.coveredAny.add(f.subtopic);
    }
    const fronts = new Map<string, string>();
    for (const f of arrayFile('flashcards', cat)) {
      const k = String(f.front ?? '').trim().toLowerCase();
      if (k && fronts.has(k)) warn(`flashcards/${cat} ${f.id}`, `same front as ${fronts.get(k)}`);
      fronts.set(k, String(f.id));
    }

    for (const c of arrayFile('cloze', cat)) {
      const where = `cloze/${cat} ${c.id ?? '?'}`;
      checkId(where, c.id, cat, 'cloze', /^[A-Z]{3}-C-\d{4}$/);
      if (c.category !== cat) err(where, 'category mismatch');
      checkSubtopic(where, c.subtopic, cat);
      checkReviewed(where, c);
      if (!nonEmpty(c.text) || c.text.split('___').length !== 2) err(where, 'text must contain exactly one "___"');
      if (!Array.isArray(c.answers) || !c.answers.length || !c.answers.every(nonEmpty)) err(where, 'answers must be a non-empty array of strings');
      R.cloze++;
      if (nonEmpty(c.subtopic)) R.coveredAny.add(c.subtopic);
    }

    for (const m of arrayFile('match', cat)) {
      const where = `match/${cat} ${m.id ?? '?'}`;
      checkId(where, m.id, cat, 'match', /^[A-Z]{3}-M-\d{3}$/);
      if (m.category !== cat) err(where, 'category mismatch');
      checkSubtopic(where, m.subtopic, cat);
      checkReviewed(where, m);
      if (!nonEmpty(m.title) || !nonEmpty(m.instructions)) err(where, 'title and instructions are required');
      if (m.image !== undefined && (!nonEmpty(m.image) || !existsSync(join(root, 'public', m.image as string)))) err(where, `image "${m.image}" not found under public/`);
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
      if (nonEmpty(m.subtopic)) R.coveredAny.add(m.subtopic);
    }

    // ---- per-category quality gates
    const n = R.questions;
    if (n >= 20) {
      R.keys.forEach((k, i) => {
        const pct = (k / n) * 100;
        if (Math.abs(pct - 25) > 5) warn(`questions/${cat}`, `answer ${'ABCD'[i]} is keyed ${pct.toFixed(0)}% (target 25% ±5)`);
      });
      const lp = (R.keyLongest / n) * 100;
      if (lp > KEY_LONGEST_MAX) warn(`questions/${cat}`, `the key is the single longest option in ${lp.toFixed(0)}% of questions (max ${KEY_LONGEST_MAX}%); test-wise students will spot it`);
      const sp = (R.keyShortest / n) * 100;
      if (sp > KEY_SHORTEST_MAX) warn(`questions/${cat}`, `the key is the single shortest option in ${sp.toFixed(0)}% of questions (max ${KEY_SHORTEST_MAX}%); test-wise students will spot it`);
      const target = [30, 50, 20];
      R.difficulty.forEach((d, i) => {
        const pct = (d / n) * 100;
        if (Math.abs(pct - target[i]) > 15) warn(`questions/${cat}`, `difficulty ${i + 1} is ${pct.toFixed(0)}% (target ~${target[i]}%)`);
      });
    }
    const leaves = ECO[cat].map((t) => t.code);
    if (n >= CATEGORY_BY_ID[cat].bankTarget) {
      for (const code of leaves) if (!R.covered.has(code)) err(`questions/${cat}`, `ECO task ${code} has no questions (bank is at target, so every task must be covered)`);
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
      checkReviewed(where, c);
      if (!Array.isArray(c.steps) || c.steps.length < 3) err(where, 'needs at least 3 steps');
      else {
        const stepIds = new Set<string>();
        (c.steps as Obj[]).forEach((s, i) => {
          const w = `${where} step ${s.id ?? i + 1}`;
          if (!nonEmpty(s.id) || stepIds.has(s.id as string)) err(w, 'step ids must be unique and non-empty');
          stepIds.add(String(s.id));
          if (!nonEmpty(s.title) || !nonEmpty(s.narrative)) err(w, 'title and narrative are required');
          checkSubtopic(w, s.subtopic, null);
          if (!isObj(s.question)) err(w, 'missing question');
          else checkMcq(w, s.question);
        });
      }
      caseCount++;
    }
  }

  // ---- notes
  const notes = {} as ValidationResult['notes'];
  for (const { id: cat } of CATEGORIES) {
    const file = join(NOTES, `${cat}.md`);
    if (!existsSync(file)) {
      notes[cat] = 'missing';
      continue;
    }
    const md = readFileSync(file, 'utf8');
    const m = md.match(/^\s*<!--\s*reviewed:\s*(\S+)\s*-->/);
    if (m && !ISO_DATE.test(m[1])) err(`notes/${cat}.md`, `reviewed marker must be <!-- reviewed: YYYY-MM-DD -->`);
    notes[cat] = m ? 'reviewed' : 'unreviewed';
    if (/<(?!!--)[a-z][^>]*>/i.test(md)) warn(`notes/${cat}.md`, 'raw HTML found; notes must be plain GFM (the PDF generator can’t render HTML)');
    for (const link of md.matchAll(/\]\(#\/practice\?([^)]*)\)/g)) {
      const params = new URLSearchParams(link[1]);
      const c = params.get('cat');
      const sub = params.get('sub');
      if (c && !(c in CATEGORY_BY_ID)) err(`notes/${cat}.md`, `quiz link has unknown cat "${c}"`);
      if (sub && ecoCategory(sub) !== c) err(`notes/${cat}.md`, `quiz link sub "${sub}" is not an ECO code of ${c}`);
    }
  }

  return { errors, warnings, report, caseCount, notes };
}

export function formatReport(r: ValidationResult, verbose = false): string {
  const lines: string[] = [];
  const pad = (s: string | number, n: number) => String(s).padEnd(n);
  const lpad = (s: string | number, n: number) => String(s).padStart(n);
  lines.push('CST content validation', '');
  lines.push(`${pad('Category', 11)}${lpad('Questions', 11)}${lpad('Reviewed', 10)}${lpad('Cards', 7)}${lpad('Cloze', 7)}${lpad('Match', 7)}${lpad('ECO (Q)', 9)}   Keys A/B/C/D   Diff 1/2/3   Notes`);
  let totQ = 0, totT = 0, totRev = 0, totCov = 0, totLeaf = 0;
  for (const c of CATEGORIES) {
    const R = r.report[c.id];
    const leaves = ECO[c.id].length;
    totQ += R.questions; totT += c.bankTarget; totRev += R.reviewedQuestions; totCov += R.covered.size; totLeaf += leaves;
    lines.push(`${pad(c.id, 11)}${lpad(`${R.questions}/${c.bankTarget}`, 11)}${lpad(R.reviewedQuestions, 10)}${lpad(R.flashcards, 7)}${lpad(R.cloze, 7)}${lpad(R.match, 7)}${lpad(`${R.covered.size}/${leaves}`, 9)}   ${pad(R.keys.join('/'), 14)} ${pad(R.difficulty.join('/'), 12)} ${r.notes[c.id]}`);
  }
  lines.push(`${pad('TOTAL', 11)}${lpad(`${totQ}/${totT}`, 11)}${lpad(totRev, 10)}${' '.repeat(21)}${lpad(`${totCov}/${totLeaf}`, 9)}`);
  lines.push(`Case walkthroughs: ${r.caseCount}`, '');
  if (verbose) {
    for (const c of CATEGORIES) {
      const R = r.report[c.id];
      if (!R.questions) continue;
      const per = ECO[c.id].map((t) => `${t.code}:${R.perLeaf.get(t.code) ?? 0}`).join('  ');
      lines.push(`${c.id} questions per ECO task: ${per}`);
    }
    lines.push('');
  }
  for (const w of r.warnings) lines.push(`WARN  ${w}`);
  for (const e of r.errors) lines.push(`ERROR ${e}`);
  lines.push('', `${r.errors.length} error(s), ${r.warnings.length} warning(s)`);
  return lines.join('\n');
}
