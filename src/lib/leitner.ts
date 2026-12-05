// Leitner spaced repetition (CLAUDE.md §6.2). Pure functions — Node-safe.
import { LEITNER_INTERVALS } from '../config';
import type { Box, Confidence, FlashRating, ISODate, SRState } from '../types';
import { addDays } from './dates';

const clampBox = (n: number): Box => Math.max(1, Math.min(5, n)) as Box;

export function dueFor(box: Box, today: ISODate): ISODate | null {
  return box === 5 ? null : addDays(today, LEITNER_INTERVALS[box]);
}

/**
 * Question result → new SR state.
 * - wrong → box 1 (due today)
 * - correct + sure → box + 1 (can reach 5 = mastered)
 * - correct + unsure (or mock, confidence null) → box + 1, capped at 4
 * - correct + guess → no promotion (and never stays mastered: capped at 4)
 * A brand-new item counts as box 1 before the result is applied.
 */
export function applyQuestionResult(
  prev: SRState | undefined,
  correct: boolean,
  confidence: Confidence | null,
  today: ISODate,
): SRState {
  const cur = prev?.box ?? 1;
  let box: Box;
  if (!correct) box = 1;
  else if (confidence === 'sure') box = clampBox(cur + 1);
  else if (confidence === 'guess') box = clampBox(Math.min(cur, 4));
  else box = clampBox(Math.min(cur + 1, 4));
  return { box, due: dueFor(box, today) };
}

/** Flashcard self-rating → new SR state. Again → 1 · Hard → same (due ≥ tomorrow) · Good → +1 · Easy → +2. */
export function applyFlashRating(prev: SRState | undefined, rating: FlashRating, today: ISODate): SRState {
  const cur = prev?.box ?? 1;
  switch (rating) {
    case 'again':
      return { box: 1, due: today };
    case 'hard': {
      const box = clampBox(Math.min(cur, 4));
      return { box, due: addDays(today, Math.max(1, LEITNER_INTERVALS[box as Exclude<Box, 5>])) };
    }
    case 'good': {
      const box = clampBox(cur + 1);
      return { box, due: dueFor(box, today) };
    }
    case 'easy': {
      const box = clampBox(cur + 2);
      return { box, due: dueFor(box, today) };
    }
  }
}

export function isDue(sr: SRState | undefined, today: ISODate): boolean {
  return !!sr && sr.due !== null && sr.due <= today;
}

/** Sort key: lower box first, then oldest due date. */
export function compareDue(a: SRState, b: SRState): number {
  return a.box - b.box || (a.due ?? '').localeCompare(b.due ?? '');
}
