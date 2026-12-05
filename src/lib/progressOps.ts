// Pure mutators on a Progress draft. Call them inside useProgress().update(p => ...), so several
// changes (e.g. record an answer + advance the session) land in one atomic save. Node-safe.
import type {
  ActiveSession,
  AttemptMode,
  Confidence,
  FlashRating,
  OptionIndex,
  Progress,
  Report,
  SessionAnswer,
  SessionKey,
} from '../types';
import { todayISO } from './dates';
import { applyFlashRating, applyQuestionResult } from './leitner';

function bumpActivity(p: Progress, answered = 1) {
  const d = todayISO();
  const log = (p.studyLog[d] ??= { seconds: 0, answered: 0 });
  log.answered += answered;
}

export function addStudySeconds(p: Progress, seconds: number) {
  const d = todayISO();
  const log = (p.studyLog[d] ??= { seconds: 0, answered: 0 });
  log.seconds += seconds;
}

/** Log a question attempt and update its Leitner state. */
export function recordQuestionAttempt(
  p: Progress,
  qid: string,
  chosen: OptionIndex,
  correct: boolean,
  confidence: Confidence | null,
  mode: AttemptMode,
) {
  const qp = (p.questions[qid] ??= { attempts: [], seen: 0 });
  qp.attempts.push({ at: new Date().toISOString(), chosen, correct, confidence, mode });
  qp.seen++;
  qp.sr = applyQuestionResult(qp.sr, correct, confidence, todayISO());
  bumpActivity(p);
}

export function rateFlashcard(p: Progress, id: string, rating: FlashRating) {
  p.flashcards[id] = { ...applyFlashRating(p.flashcards[id], rating, todayISO()), lastRating: rating };
  bumpActivity(p);
}

export function recordCloze(p: Progress, id: string, correct: boolean) {
  const c = (p.cloze[id] ??= { attempts: 0, correct: 0, lastAt: '' });
  c.attempts++;
  if (correct) c.correct++;
  c.lastAt = new Date().toISOString();
  bumpActivity(p);
}

export function recordMatch(p: Progress, id: string, score: number, timeSec: number) {
  const m = p.match[id];
  if (!m) p.match[id] = { bestScore: score, bestTimeSec: timeSec, plays: 1 };
  else {
    m.plays++;
    if (score > m.bestScore || (score === m.bestScore && timeSec < m.bestTimeSec)) {
      m.bestScore = score;
      m.bestTimeSec = timeSec;
    }
  }
  bumpActivity(p);
}

export function recordCaseStep(p: Progress, caseId: string, stepId: string, correct: boolean, isLast: boolean) {
  const c = (p.cases[caseId] ??= { stepCorrect: {} });
  c.stepCorrect[stepId] = correct;
  if (isLast) c.completedAt = new Date().toISOString();
  bumpActivity(p);
}

export function setExplain(p: Progress, qid: string, mark: 'got' | 'partly' | 'missed') {
  const qp = (p.questions[qid] ??= { attempts: [], seen: 0 });
  qp.lastExplain = mark;
  if (mark === 'missed') qp.sr = { box: 1, due: todayISO() };
  bumpActivity(p);
}

export function toggleFlag(p: Progress, qid: string) {
  const qp = (p.questions[qid] ??= { attempts: [], seen: 0 });
  qp.flagged = !qp.flagged;
}

export function addReport(p: Progress, r: Omit<Report, 'at'>) {
  p.reports.push({ ...r, at: new Date().toISOString() });
}

// ---------------------------------------------------------------- sessions

export function startSession(
  p: Progress,
  key: SessionKey,
  itemIds: string[],
  config?: Record<string, unknown>,
  mock?: ActiveSession['mock'],
): void {
  const s: ActiveSession = { key, itemIds, index: 0, startedAt: new Date().toISOString(), answers: {}, config, mock };
  p.sessions[key] = s;
}

export function setSessionAnswer(p: Progress, key: SessionKey, pos: number, patch: SessionAnswer) {
  const s = p.sessions[key];
  if (!s) return;
  s.answers[String(pos)] = { ...s.answers[String(pos)], ...patch };
}

/** Re-append an item once (e.g. answered wrong in Smart Review). */
export function requeue(p: Progress, key: SessionKey, ref: string) {
  const s = p.sessions[key];
  if (!s) return;
  const seen = (s.config?.requeued as string[] | undefined) ?? [];
  if (seen.includes(ref)) return;
  s.itemIds.push(ref);
  s.config = { ...s.config, requeued: [...seen, ref] };
}

export function gotoIndex(p: Progress, key: SessionKey, index: number) {
  const s = p.sessions[key];
  if (s) s.index = index;
}

export function endSession(p: Progress, key: SessionKey) {
  delete p.sessions[key];
}
