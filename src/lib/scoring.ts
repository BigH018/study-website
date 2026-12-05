// Category stats, readiness estimate and mock scoring (CLAUDE.md §6.9, §6.11). Pure — Node-safe.
import { CATEGORIES, CATEGORY_IDS, PASS_MARK, SCORED_QUESTIONS } from '../config';
import type { CategoryId, ISODate, MockResult, OptionIndex, Progress, Question } from '../types';
import { daysBetween, toISODate } from './dates';

export interface CategoryStats {
  bank: number;
  answered: number; // distinct questions attempted
  correct: number; // latest attempt correct
  mastered: number; // SR box 5
  smoothedAcc: number; // (correct + 1) / (answered + 2)
}

export function categoryStats(questions: Question[], progress: Progress): Record<CategoryId, CategoryStats> {
  const out = Object.fromEntries(
    CATEGORY_IDS.map((id) => [id, { bank: 0, answered: 0, correct: 0, mastered: 0, smoothedAcc: 0.5 }]),
  ) as Record<CategoryId, CategoryStats>;
  for (const q of questions) {
    const s = out[q.category];
    s.bank++;
    const qp = progress.questions[q.id];
    const last = qp?.attempts.at(-1);
    if (last) {
      s.answered++;
      if (last.correct) s.correct++;
    }
    if (qp?.sr?.box === 5) s.mastered++;
  }
  for (const s of Object.values(out)) s.smoothedAcc = (s.correct + 1) / (s.answered + 2);
  return out;
}

export interface Readiness {
  estimate: number; // out of 150
  band: 'red' | 'amber' | 'green';
  fromMock: boolean;
  answered: number;
}

export function readiness(stats: Record<CategoryId, CategoryStats>, mocks: MockResult[], today: ISODate): Readiness {
  let est = 0;
  let answered = 0;
  for (const c of CATEGORIES) {
    est += c.examItems * stats[c.id].smoothedAcc;
    answered += stats[c.id].answered;
  }
  const last = mocks.at(-1);
  const recent = last && daysBetween(toISODate(new Date(last.finishedAt)), today) <= 7;
  if (recent && last.total > 0) est = 0.5 * est + 0.5 * (last.correct / last.total) * SCORED_QUESTIONS;
  const estimate = Math.round(est);
  return { estimate, band: estimate < 90 ? 'red' : estimate < 105 ? 'amber' : 'green', fromMock: !!recent, answered };
}

export function scaledPassMark(total: number): number {
  return Math.ceil((PASS_MARK / SCORED_QUESTIONS) * total);
}

export function scoreMock(
  questions: Question[],
  answers: (OptionIndex | null)[],
  flags: boolean[],
  meta: { id: string; startedAt: string; finishedAt: string; timeUsedSec: number },
): MockResult {
  const byCategory = Object.fromEntries(CATEGORY_IDS.map((id) => [id, { correct: 0, total: 0 }])) as MockResult['byCategory'];
  let correct = 0;
  const rows = questions.map((q, i) => {
    const chosen = answers[i] ?? null;
    const ok = chosen === q.answer;
    byCategory[q.category].total++;
    if (ok) {
      byCategory[q.category].correct++;
      correct++;
    }
    return { qid: q.id, chosen, correct: ok, flagged: !!flags[i] };
  });
  return { ...meta, total: questions.length, correct, passMark: scaledPassMark(questions.length), byCategory, answers: rows };
}

/** Consecutive days with ≥ 1 answered item, ending today or yesterday. */
export function streak(progress: Progress, today: ISODate): number {
  const days = new Set(Object.entries(progress.studyLog).filter(([, v]) => v.answered > 0).map(([d]) => d));
  let d = new Date(today + 'T00:00:00');
  if (!days.has(toISODate(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(toISODate(d))) {
    n++;
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  }
  return n;
}
