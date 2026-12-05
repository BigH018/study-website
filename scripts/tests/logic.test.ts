// Unit tests for the pure study logic. Run: npm test  (node:test via tsx)
// Importing these modules from Node also proves they stay Node-safe (needed by the Stage 4.5 PDF script).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CATEGORIES } from '../../src/config.ts';
import { isClozeMatch, normalize } from '../../src/lib/answerMatch.ts';
import { blueprintCounts, drawBlueprint, interleave } from '../../src/lib/blueprint.ts';
import { buildDailyPlan } from '../../src/lib/dailyPlan.ts';
import { addDays, daysBetween } from '../../src/lib/dates.ts';
import { applyFlashRating, applyQuestionResult } from '../../src/lib/leitner.ts';
import { recordQuestionAttempt } from '../../src/lib/progressOps.ts';
import { categoryStats, readiness, scaledPassMark, streak } from '../../src/lib/scoring.ts';
import { emptyProgress, migrate, STORAGE_VERSION } from '../../src/lib/storage.ts';
import type { CategoryId, Flashcard, Question } from '../../src/types.ts';

const T = '2026-12-05';

describe('leitner', () => {
  it('wrong → box 1 due today', () => {
    assert.deepEqual(applyQuestionResult({ box: 4, due: T }, false, 'sure', T), { box: 1, due: T });
  });
  it('new + correct + sure → box 2 (tomorrow)', () => {
    assert.deepEqual(applyQuestionResult(undefined, true, 'sure', T), { box: 2, due: addDays(T, 1) });
  });
  it('sure can reach mastered; unsure is capped at 4', () => {
    assert.deepEqual(applyQuestionResult({ box: 4, due: T }, true, 'sure', T), { box: 5, due: null });
    assert.equal(applyQuestionResult({ box: 4, due: T }, true, 'unsure', T).box, 4);
    assert.equal(applyQuestionResult({ box: 3, due: T }, true, null, T).box, 4); // mock = unsure
  });
  it('correct guess never promotes and never stays mastered', () => {
    assert.equal(applyQuestionResult({ box: 3, due: T }, true, 'guess', T).box, 3);
    assert.equal(applyQuestionResult({ box: 5, due: null }, true, 'guess', T).box, 4);
    assert.deepEqual(applyQuestionResult(undefined, true, 'guess', T), { box: 1, due: T });
  });
  it('intervals: box3 = +3 days, box4 = +6 days', () => {
    assert.equal(applyQuestionResult({ box: 2, due: T }, true, 'sure', T).due, addDays(T, 3));
    assert.equal(applyQuestionResult({ box: 3, due: T }, true, 'sure', T).due, addDays(T, 6));
  });
  it('flashcards: again/hard/good/easy', () => {
    assert.deepEqual(applyFlashRating({ box: 3, due: T }, 'again', T), { box: 1, due: T });
    assert.deepEqual(applyFlashRating({ box: 1, due: T }, 'hard', T), { box: 1, due: addDays(T, 1) });
    assert.equal(applyFlashRating({ box: 2, due: T }, 'good', T).box, 3);
    assert.deepEqual(applyFlashRating({ box: 4, due: T }, 'easy', T), { box: 5, due: null });
  });
});

describe('blueprint', () => {
  it('150 splits exactly into the exam blueprint', () => {
    const b = blueprintCounts(150);
    for (const c of CATEGORIES) assert.equal(b[c.id], c.examItems, c.id);
  });
  it('any n sums to n', () => {
    for (const n of [1, 7, 10, 25, 50, 75, 149]) assert.equal(Object.values(blueprintCounts(n)).reduce((a, b) => a + b, 0), n);
  });
  it('interleave avoids same-category neighbours when possible', () => {
    const items = ['a', 'a', 'a', 'b', 'b', 'c'];
    const out = interleave(items, (x) => x);
    for (let i = 1; i < out.length; i++) assert.notEqual(out[i], out[i - 1]);
  });
  it('drawBlueprint fills shortfalls from other categories', () => {
    const qs = mkQuestions({ intraop: 2, micro: 10 });
    const got = drawBlueprint(qs, 10, (x) => x);
    assert.equal(got.length, 10);
    assert.equal(new Set(got.map((q) => q.id)).size, 10);
  });
});

describe('cloze matching', () => {
  it('decimals are kept: 45 does not match 4.5, 1000 matches 1,000', () => {
    assert.equal(isClozeMatch('45', ['4.5']), false);
    assert.equal(isClozeMatch('4.5', ['4.5']), true);
    assert.equal(isClozeMatch('5', ['0.5', '.5']), false);
    assert.equal(isClozeMatch('0.5', ['0.5', '.5']), true);
    assert.equal(isClozeMatch('1000', ['1,000']), true);
    assert.equal(isClozeMatch('e.g. stapler', ['eg stapler']), true);
  });
  it('normalises case, punctuation, articles', () => {
    assert.equal(normalize('  The Bowie-Dick  '), 'bowie dick');
    assert.ok(isClozeMatch('bowie dick', ['Bowie-Dick']));
    assert.ok(isClozeMatch('ECTOMY', ['-ectomy']));
  });
  it('tolerates a typo in longer words only', () => {
    assert.ok(isClozeMatch('stearothermophilis', ['stearothermophilus']));
    assert.ok(!isClozeMatch('bole', ['bile'])); // short words (< 5 letters) must be exact
    assert.ok(isClozeMatch('rescu', ['rescue'])); // 1 edit on 6 letters is OK
    assert.ok(!isClozeMatch('resc', ['rescue'])); // 2 edits on 6 letters is not
  });
  it('numbers must match exactly', () => {
    assert.ok(isClozeMatch('250', ['250']));
    assert.ok(isClozeMatch('250°', ['250']));
    assert.ok(!isClozeMatch('270', ['250']));
  });
});

describe('daily plan', () => {
  const qs = mkQuestions({ preop: 30, intraop: 60, micro: 10 });
  const cards: Flashcard[] = [];
  const exam = '2026-12-23';
  it('day 1 (18 days out): new questions, no mock', () => {
    const plan = buildDailyPlan(qs, cards, emptyProgress(), T, exam);
    assert.equal(plan.kind, 'normal');
    assert.equal(daysBetween(T, exam), 18);
    assert.ok(plan.blocks.some((b) => b.id === 'new' && b.items.length >= 20));
  });
  it('mock days are 13, 7 and 3 days before the exam', () => {
    for (const d of [13, 7, 3]) assert.equal(buildDailyPlan(qs, cards, emptyProgress(), addDays(exam, -d), exam).kind, 'mock-day');
    assert.equal(buildDailyPlan(qs, cards, emptyProgress(), addDays(exam, -12), exam).kind, 'normal');
  });
  it('final 2 days are review-only', () => {
    const p = emptyProgress();
    recordQuestionAttempt(p, qs[0].id, 1, false, 'sure', 'practice');
    const plan = buildDailyPlan(qs, cards, p, addDays(exam, -2), exam);
    assert.equal(plan.kind, 'final-review');
    assert.ok(plan.blocks[0].items.includes(`q:${qs[0].id}`));
    assert.ok(!plan.blocks.some((b) => b.id === 'new'));
  });
  it('exam day and after', () => {
    assert.equal(buildDailyPlan(qs, cards, emptyProgress(), exam, exam).kind, 'exam-day');
    assert.equal(buildDailyPlan(qs, cards, emptyProgress(), addDays(exam, 1), exam).kind, 'exam-over');
  });
});

describe('scoring', () => {
  it('scaled pass mark', () => {
    assert.equal(scaledPassMark(150), 98);
    assert.equal(scaledPassMark(50), 33);
  });
  it('readiness starts at ~75/150 with no data', () => {
    const r = readiness(categoryStats([], emptyProgress()), [], T);
    assert.equal(r.estimate, 75);
    assert.equal(r.band, 'red');
  });
  it('streak counts consecutive days ending today or yesterday', () => {
    const p = emptyProgress();
    for (const d of [T, addDays(T, -1), addDays(T, -2), addDays(T, -4)]) p.studyLog[d] = { seconds: 60, answered: 3 };
    assert.equal(streak(p, T), 3);
    assert.equal(streak(p, addDays(T, 1)), 3); // nothing yet today: yesterday's streak still counts
    assert.equal(streak(p, addDays(T, 2)), 0);
  });
});

function mkQuestions(spec: Partial<Record<CategoryId, number>>): Question[] {
  const out: Question[] = [];
  for (const [cat, n] of Object.entries(spec) as [CategoryId, number][]) {
    for (let i = 0; i < n; i++) {
      out.push({
        id: `${cat}-${i}`, category: cat, subtopic: 'x', difficulty: 2, stem: `${cat} ${i}`,
        options: ['a', 'b', 'c', 'd'], answer: 0, explanation: 'e', optionRationales: ['a', 'b', 'c', 'd'], reference: 'r',
      });
    }
  }
  return out;
}

describe('storage migration (progress must survive every redeploy)', () => {
  it('keeps all existing data and fills missing fields', () => {
    const old = {
      version: 1,
      questions: { 'MIC-Q-0001': { attempts: [{ at: '2026-12-05T10:00:00Z', chosen: 1, correct: true, confidence: 'sure', mode: 'practice' }], seen: 1, sr: { box: 2, due: '2026-12-06' } } },
      flashcards: { 'MIC-F-0001': { box: 3, due: '2026-12-08' } },
      mocks: [],
      settings: { examDate: '2026-12-30' },
      // cloze/match/cases/sessions/studyLog/reports missing (as if saved by an older build)
    };
    const p = migrate(JSON.parse(JSON.stringify(old)));
    assert.deepEqual(p.questions, old.questions);
    assert.deepEqual(p.flashcards, old.flashcards);
    assert.equal(p.settings.examDate, '2026-12-30');
    assert.deepEqual(p.cloze, {});
    assert.deepEqual(p.reports, []);
    assert.equal(p.version, STORAGE_VERSION);
  });
  it('repairs null / wrong-typed containers without throwing', () => {
    const p = migrate({ questions: null, mocks: {}, reports: 'x', settings: [] });
    assert.deepEqual(p.questions, {});
    assert.deepEqual(p.mocks, []);
    assert.deepEqual(p.reports, []);
    assert.deepEqual(p.settings, {});
  });
  it('preserves unknown fields (written by a newer build)', () => {
    const p = migrate({ questions: {}, futureField: { a: 1 } }) as unknown as Record<string, unknown>;
    assert.deepEqual(p.futureField, { a: 1 });
  });
  it('garbage input gives an empty, valid progress object', () => {
    assert.deepEqual(migrate('nope'), emptyProgress());
    assert.deepEqual(migrate(null), emptyProgress());
  });
});
