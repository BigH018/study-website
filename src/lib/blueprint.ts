// Exam-proportion sampling and interleaving (CLAUDE.md §6.3, §6.9). Pure — Node-safe (reused by PDFs).
import { CATEGORIES, SCORED_QUESTIONS } from '../config';
import type { CategoryId, Progress, Question } from '../types';
import { shuffle, type Rng } from './shuffle';

/** Split n across categories in real-exam proportions (largest-remainder method). Sums exactly to n. */
export function blueprintCounts(n: number): Record<CategoryId, number> {
  const raw = CATEGORIES.map((c) => ({ id: c.id, exact: (c.examItems / SCORED_QUESTIONS) * n }));
  const out = Object.fromEntries(raw.map((r) => [r.id, Math.floor(r.exact)])) as Record<CategoryId, number>;
  let left = n - Object.values(out).reduce((a, b) => a + b, 0);
  for (const r of [...raw].sort((a, b) => (b.exact % 1) - (a.exact % 1))) {
    if (left <= 0) break;
    out[r.id]++;
    left--;
  }
  return out;
}

/**
 * Priority order for drawing questions: unseen → wrong last time → least recently seen.
 * Random tie-break within each group.
 */
export function prioritize(qs: Question[], progress: Progress, rng: Rng = Math.random): Question[] {
  const unseen: Question[] = [];
  const wrong: Question[] = [];
  const rest: { q: Question; at: string }[] = [];
  for (const q of qs) {
    const last = progress.questions[q.id]?.attempts.at(-1);
    if (!last) unseen.push(q);
    else if (!last.correct) wrong.push(q);
    else rest.push({ q, at: last.at });
  }
  rest.sort((a, b) => a.at.localeCompare(b.at));
  return [...shuffle(unseen, rng), ...shuffle(wrong, rng), ...rest.map((r) => r.q)];
}

/** Greedy interleave: never two of the same category in a row when avoidable. */
export function interleave<T>(items: T[], catOf: (t: T) => string, rng: Rng = Math.random): T[] {
  const groups = new Map<string, T[]>();
  for (const it of shuffle(items, rng)) {
    const k = catOf(it);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(it);
  }
  const out: T[] = [];
  let prev: string | null = null;
  while (out.length < items.length) {
    const candidates = [...groups.entries()].filter(([, g]) => g.length > 0).sort((a, b) => b[1].length - a[1].length);
    const pick = candidates.find(([k]) => k !== prev) ?? candidates[0];
    out.push(pick[1].shift()!);
    prev = pick[0];
  }
  return out;
}

/**
 * Draw n questions in exam proportions from `pool`, using `order` to rank within a category
 * (default: prioritize by progress). Shortfalls in small categories are filled from the rest.
 */
export function drawBlueprint(
  pool: Question[],
  n: number,
  order: (qs: Question[]) => Question[],
  rng: Rng = Math.random,
): Question[] {
  const want = blueprintCounts(Math.min(n, pool.length));
  const byCat = new Map<CategoryId, Question[]>();
  for (const c of CATEGORIES) byCat.set(c.id, order(pool.filter((q) => q.category === c.id)));
  const chosen: Question[] = [];
  for (const c of CATEGORIES) chosen.push(...byCat.get(c.id)!.slice(0, want[c.id]));
  if (chosen.length < Math.min(n, pool.length)) {
    const taken = new Set(chosen.map((q) => q.id));
    const rest = order(pool.filter((q) => !taken.has(q.id)));
    chosen.push(...rest.slice(0, Math.min(n, pool.length) - chosen.length));
  }
  return interleave(chosen, (q) => q.category, rng);
}
