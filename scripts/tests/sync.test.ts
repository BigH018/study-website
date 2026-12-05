// Unit tests for progress sync merging (src/lib/sync.ts). Run: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { emptyProgress, migrate } from '../../src/lib/storage.ts';
import { markReplaced, mergeProgress, sameSyncedData, stableStringify, stampChanges, toSyncPayload } from '../../src/lib/sync.ts';
import type { Attempt, Progress } from '../../src/types.ts';

const at = (h: number) => `2026-12-05T${String(h).padStart(2, '0')}:00:00.000Z`;
const attempt = (h: number, correct = true): Attempt => ({ at: at(h), chosen: correct ? 1 : 2, correct, confidence: 'sure', mode: 'practice' });
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

/** Two devices that started from the same synced state. */
function devices() {
  const base = emptyProgress();
  base.questions['Q1'] = { attempts: [attempt(1)], seen: 1, sr: { box: 2, due: '2026-12-06' }, updatedAt: at(1) };
  base.flashcards['F1'] = { box: 2, due: '2026-12-06', updatedAt: at(1) };
  return { a: clone(base), b: clone(base) };
}

describe('sync: stampChanges', () => {
  it('stamps only records that changed', () => {
    const prev = devices().a;
    const next = clone(prev);
    next.questions['Q1'].attempts.push(attempt(2));
    next.questions['Q2'] = { attempts: [attempt(2)], seen: 1 };
    stampChanges(prev, next, at(9));
    assert.equal(next.questions['Q1'].updatedAt, at(9));
    assert.equal(next.questions['Q2'].updatedAt, at(9));
    assert.equal(next.flashcards['F1'].updatedAt, at(1)); // untouched
  });
  it('stamps settings and changed reports', () => {
    const prev = emptyProgress();
    prev.reports = [{ itemId: 'Q1', itemType: 'question', note: '', at: at(1) }];
    const next = clone(prev);
    next.settings.dailyNewCap = 40;
    next.reports[0].resolved = true;
    stampChanges(prev, next, at(9));
    assert.equal(next.sync?.settingsAt, at(9));
    assert.equal(next.reports[0].updatedAt, at(9));
  });
  it('an unchanged update stamps nothing', () => {
    const prev = devices().a;
    const next = stampChanges(prev, clone(prev), at(9));
    assert.equal(stableStringify(next), stableStringify(prev));
  });
});

describe('sync: mergeProgress', () => {
  it('unions question attempts made on two devices (no answer is lost)', () => {
    const { a, b } = devices();
    a.questions['Q1'].attempts.push(attempt(3, false));
    a.questions['Q1'].sr = { box: 1, due: '2026-12-05' };
    a.questions['Q1'].updatedAt = at(3);
    b.questions['Q1'].attempts.push(attempt(4));
    b.questions['Q1'].sr = { box: 3, due: '2026-12-08' };
    b.questions['Q1'].updatedAt = at(4);
    const m = mergeProgress(a, b);
    assert.deepEqual(m.questions['Q1'].attempts.map((x) => x.at), [at(1), at(3), at(4)]);
    assert.deepEqual(m.questions['Q1'].sr, { box: 3, due: '2026-12-08' }); // newest wins
    assert.equal(m.questions['Q1'].seen, 3);
  });
  it('newest record wins for flashcards; new items from either side are kept', () => {
    const { a, b } = devices();
    a.flashcards['F1'] = { box: 4, due: '2026-12-11', updatedAt: at(5) };
    b.flashcards['F1'] = { box: 1, due: '2026-12-05', updatedAt: at(6) };
    b.cloze['C1'] = { attempts: 1, correct: 1, lastAt: at(6), updatedAt: at(6) };
    a.match['M1'] = { bestScore: 8, bestTimeSec: 30, plays: 1, updatedAt: at(2) };
    const m = mergeProgress(a, b);
    assert.equal(m.flashcards['F1'].box, 1);
    assert.ok(m.cloze['C1']);
    assert.ok(m.match['M1']);
  });
  it('mocks are unioned by id, study log takes the max per day, reports are merged', () => {
    const { a, b } = devices();
    const mock = (id: string, h: number) => ({ id, startedAt: at(h - 1), finishedAt: at(h), total: 50, correct: 40, passMark: 33, byCategory: {} as Progress['mocks'][0]['byCategory'], answers: [], timeUsedSec: 60 });
    a.mocks = [mock('m1', 3)];
    b.mocks = [mock('m1', 3), mock('m2', 5)];
    a.studyLog['2026-12-05'] = { seconds: 600, answered: 20 };
    b.studyLog['2026-12-05'] = { seconds: 300, answered: 30 };
    b.studyLog['2026-12-04'] = { seconds: 100, answered: 5 };
    a.reports = [{ itemId: 'Q1', itemType: 'question', note: 'x', at: at(2) }];
    b.reports = [{ itemId: 'Q1', itemType: 'question', note: 'x', at: at(2), resolved: true, updatedAt: at(4) }];
    const m = mergeProgress(a, b);
    assert.deepEqual(m.mocks.map((x) => x.id), ['m1', 'm2']);
    assert.deepEqual(m.studyLog['2026-12-05'], { seconds: 600, answered: 30 });
    assert.ok(m.studyLog['2026-12-04']);
    assert.equal(m.reports.length, 1);
    assert.equal(m.reports[0].resolved, true);
  });
  it('newest settings win', () => {
    const { a, b } = devices();
    a.settings = { examDate: '2026-12-30' };
    a.sync = { settingsAt: at(2) };
    b.settings = { examDate: '2027-01-05', mockTimer: 'full' };
    b.sync = { settingsAt: at(3) };
    assert.deepEqual(mergeProgress(a, b).settings, b.settings);
    assert.deepEqual(mergeProgress(b, a).settings, b.settings);
  });
  it('sessions are device-local: never taken from the remote copy', () => {
    const { a, b } = devices();
    a.sessions.practice = { key: 'practice', itemIds: ['q:Q1'], index: 0, startedAt: at(1), answers: {} };
    b.sessions.mock = { key: 'mock', itemIds: ['Q1'], index: 0, startedAt: at(2), answers: {} };
    const m = mergeProgress(a, b);
    assert.deepEqual(Object.keys(m.sessions), ['practice']);
    assert.deepEqual(toSyncPayload(m).sessions, {});
  });
  it('is idempotent and order-independent (both devices converge)', () => {
    const { a, b } = devices();
    a.questions['Q1'].attempts.push(attempt(3));
    a.questions['Q1'].updatedAt = at(3);
    b.questions['Q2'] = { attempts: [attempt(4)], seen: 1, updatedAt: at(4) };
    b.flashcards['F1'] = { box: 3, due: '2026-12-08', updatedAt: at(4) };
    // Same timestamp, different content: tie must resolve the same way on both devices.
    a.cloze['C1'] = { attempts: 2, correct: 1, lastAt: at(5) };
    b.cloze['C1'] = { attempts: 1, correct: 1, lastAt: at(5) };
    const ab = mergeProgress(a, b);
    const ba = mergeProgress(b, a);
    assert.ok(sameSyncedData(ab, ba));
    assert.ok(sameSyncedData(mergeProgress(ab, b), ab));
    assert.ok(sameSyncedData(mergeProgress(a, ab), ab));
    assert.ok(sameSyncedData(mergeProgress(ab, ab), ab));
  });
  it('a reset on one device is not undone by the other device', () => {
    const { a, b } = devices();
    // b keeps studying before and after a's reset (without syncing in between).
    b.questions['Q2'] = { attempts: [attempt(2)], seen: 1, updatedAt: at(2) };
    b.studyLog['2026-12-04'] = { seconds: 100, answered: 5 };
    const reset = markReplaced({ ...emptyProgress(), settings: a.settings }, at(5));
    b.questions['Q3'] = { attempts: [attempt(6)], seen: 1, updatedAt: at(6) };
    const m = mergeProgress(reset, b);
    assert.deepEqual(Object.keys(m.questions), ['Q3']); // only work done after the reset survives
    assert.deepEqual(m.flashcards, {});
    assert.equal(m.studyLog['2026-12-04'], undefined);
    assert.equal(m.sync?.resetAt, at(5));
    assert.ok(sameSyncedData(mergeProgress(b, reset), m)); // same result from b's side
  });
  it('pre-sync data (no stamps) merges without loss', () => {
    const a = migrate({ questions: { Q1: { attempts: [attempt(1)], seen: 1 } } });
    const b = emptyProgress();
    const m = mergeProgress(b, a);
    assert.equal(m.questions['Q1'].attempts.length, 1);
    assert.equal(m.sync, undefined);
  });
});
