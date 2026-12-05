// Daily Plan generator (CLAUDE.md §6.11). Pure — Node-safe.
import { CATEGORIES, PLAN } from '../config';
import type { Flashcard, ISODate, Progress, Question } from '../types';
import { drawBlueprint, interleave, prioritize } from './blueprint';
import { daysBetween, toISODate } from './dates';
import { compareDue, isDue } from './leitner';
import { categoryStats } from './scoring';
import { shuffle } from './shuffle';

export type PlanKind = 'exam-over' | 'exam-day' | 'final-review' | 'mock-day' | 'normal';

export interface PlanBlock {
  id: 'due' | 'weak' | 'new' | 'review';
  label: string;
  detail: string;
  items: string[]; // 'q:<id>' | 'f:<id>'
}

export interface DailyPlan {
  kind: PlanKind;
  daysLeft: number;
  headline: string;
  mockSuggested: boolean;
  blocks: PlanBlock[];
  estMinutes: number;
}

const estimate = (items: string[]) =>
  Math.round(items.reduce((m, r) => m + (r.startsWith('f:') ? 0.25 : 1), 0));

/** Due questions + flashcards, lowest box / oldest due first, interleaved q/f. */
export function dueItems(questions: Question[], cards: Flashcard[], progress: Progress, today: ISODate): string[] {
  const dq = questions
    .filter((q) => isDue(progress.questions[q.id]?.sr, today))
    .sort((a, b) => compareDue(progress.questions[a.id].sr!, progress.questions[b.id].sr!));
  const df = cards
    .filter((f) => isDue(progress.flashcards[f.id], today))
    .sort((a, b) => compareDue(progress.flashcards[a.id], progress.flashcards[b.id]));
  const qi = interleave(dq, (q) => q.category).map((q) => `q:${q.id}`);
  const fi = interleave(df, (f) => f.category).map((f) => `f:${f.id}`);
  const out: string[] = [];
  for (let i = 0; i < Math.max(qi.length, fi.length); i++) {
    if (qi[i]) out.push(qi[i]);
    if (fi[i]) out.push(fi[i]);
  }
  return out;
}

export function buildDailyPlan(
  questions: Question[],
  cards: Flashcard[],
  progress: Progress,
  today: ISODate,
  examDate: ISODate,
): DailyPlan {
  const D = daysBetween(today, examDate);
  const base = { daysLeft: D, mockSuggested: false };

  if (D < 0) return { ...base, kind: 'exam-over', headline: 'Exam complete — well done!', blocks: [], estMinutes: 0 };
  if (D === 0)
    return { ...base, kind: 'exam-day', headline: 'Exam day. Skim your notes lightly, eat well, and trust your preparation.', blocks: [], estMinutes: 0 };

  const due = dueItems(questions, cards, progress, today);

  if (D <= PLAN.FINAL_REVIEW_DAYS) {
    const wrong: string[] = [];
    const flagged: string[] = [];
    const guessed: string[] = [];
    for (const q of questions) {
      const qp = progress.questions[q.id];
      const last = qp?.attempts.at(-1);
      if (last && !last.correct) wrong.push(`q:${q.id}`);
      else if (qp?.flagged) flagged.push(`q:${q.id}`);
      else if (last?.correct && last.confidence === 'guess') guessed.push(`q:${q.id}`);
    }
    const seen = new Set([...wrong, ...flagged, ...guessed]);
    const items = [...wrong, ...flagged, ...guessed, ...due.filter((r) => !seen.has(r))];
    return {
      ...base,
      kind: 'final-review',
      headline: 'Final review: only things you missed, flagged or guessed. No new material.',
      blocks: [{ id: 'review', label: 'Final review', detail: `${wrong.length} wrong · ${flagged.length} flagged · ${guessed.length} guessed · due items`, items }],
      estMinutes: estimate(items),
    };
  }

  const mockDoneToday = progress.mocks.some((m) => toISODate(new Date(m.finishedAt)) === today);
  if ((PLAN.MOCK_DAYS_BEFORE_EXAM as readonly number[]).includes(D) && !mockDoneToday) {
    const items = due.slice(0, PLAN.MOCK_DAY_DUE_CAP);
    return {
      ...base,
      kind: 'mock-day',
      mockSuggested: true,
      headline: 'Mock exam day: take a full timed mock, then clear your due reviews.',
      blocks: items.length ? [{ id: 'due', label: 'Due reviews', detail: 'After the mock', items }] : [],
      estMinutes: estimate(items),
    };
  }

  const blocks: PlanBlock[] = [];
  const dueBlock = due.slice(0, PLAN.DUE_CAP);
  if (dueBlock.length)
    blocks.push({ id: 'due', label: 'Due reviews', detail: `${dueBlock.length} spaced-repetition items${due.length > dueBlock.length ? ` (${due.length - dueBlock.length} roll over)` : ''}`, items: dueBlock });
  const used = new Set(dueBlock);

  // Weak categories (need ≥ 5 attempts to judge).
  const stats = categoryStats(questions, progress);
  const weakCats = CATEGORIES.filter((c) => stats[c.id].answered >= 5)
    .sort((a, b) => stats[a.id].smoothedAcc - stats[b.id].smoothedAcc)
    .slice(0, PLAN.WEAK_CATEGORIES);
  const weakItems: string[] = [];
  for (const c of weakCats) {
    const pool = questions.filter((q) => q.category === c.id && !used.has(`q:${q.id}`));
    const wrong = pool.filter((q) => progress.questions[q.id]?.attempts.at(-1)?.correct === false);
    const unseen = pool.filter((q) => !progress.questions[q.id]?.attempts.length);
    for (const q of [...shuffle(wrong), ...shuffle(unseen)].slice(0, PLAN.WEAK_PER_CAT)) weakItems.push(`q:${q.id}`);
  }
  if (weakItems.length) {
    blocks.push({ id: 'weak', label: 'Weakest areas', detail: weakCats.map((c) => c.short).join(' + '), items: weakItems });
    weakItems.forEach((r) => used.add(r));
  }

  // New questions, spread over the remaining study days.
  const unseen = questions.filter((q) => !progress.questions[q.id]?.attempts.length && !used.has(`q:${q.id}`));
  const mockDaysLeft = PLAN.MOCK_DAYS_BEFORE_EXAM.filter((m) => m < D && m > PLAN.FINAL_REVIEW_DAYS).length;
  const studyDaysLeft = Math.max(1, D - PLAN.FINAL_REVIEW_DAYS - mockDaysLeft);
  const cap = progress.settings.dailyNewCap ?? PLAN.NEW_CAP_DEFAULT;
  const target = Math.min(unseen.length, Math.max(PLAN.NEW_MIN, Math.min(cap, Math.ceil(unseen.length / studyDaysLeft))));
  if (target > 0) {
    const fresh = drawBlueprint(unseen, target, (qs) => prioritize(qs, progress));
    blocks.push({ id: 'new', label: 'New questions', detail: 'Mixed in exam proportions', items: fresh.map((q) => `q:${q.id}`) });
  }

  const all = blocks.flatMap((b) => b.items);
  return {
    ...base,
    kind: 'normal',
    headline: all.length ? `${all.length} items planned for today` : 'Nothing left to plan. Try a mock exam or Explain It.',
    blocks,
    estMinutes: estimate(all),
  };
}
