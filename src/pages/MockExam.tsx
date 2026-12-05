// Mock exam (CLAUDE.md §6.9): blueprint-weighted, timer that survives refresh (endsAt in the saved
// session), navigator, flag-for-review, no feedback until submit.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Chips from '../components/Chips';
import Icon from '../components/Icon';
import ShortcutHint from '../components/ShortcutHint';
import Loading from '../components/Loading';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import QuestionCard from '../components/QuestionCard';
import {
  CATEGORIES,
  effectiveMockTimer,
  MOCK_TIMER_LABELS,
  MOCK_TIMER_MINUTES,
  SCORED_QUESTIONS,
} from '../config';
import { useAllContent } from '../hooks/useContent';
import { answerKeys, useHotkeys } from '../hooks/useHotkeys';
import { formatDuration, useNow } from '../hooks/useNow';
import { useProgress } from '../hooks/useProgress';
import { blueprintCounts, drawBlueprint } from '../lib/blueprint';
import { endSession, gotoIndex, recordQuestionAttempt, setSessionAnswer, startSession } from '../lib/progressOps';
import { scaledPassMark, scoreMock } from '../lib/scoring';
import { hashString, permutation, seededRng, shuffle } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { ActiveSession, MockTimerMode, OptionIndex, Progress, Question } from '../types';

const LENGTHS = [SCORED_QUESTIONS, 50];

/** Prefer questions never used in a previous mock, then least recently seen. */
function mockOrder(qs: Question[], p: Progress): Question[] {
  const used = new Set(p.mocks.flatMap((m) => m.answers.map((a) => a.qid)));
  const lastAt = (id: string) => p.questions[id]?.attempts.at(-1)?.at ?? '';
  return shuffle(qs).sort((a, b) => Number(used.has(a.id)) - Number(used.has(b.id)) || lastAt(a.id).localeCompare(lastAt(b.id)));
}

export default function MockExam() {
  const { progress } = useProgress();
  const { data, loading } = useAllContent();
  if (loading || !data) return <Loading />;
  const s = progress.sessions.mock;
  return s ? <MockRunner s={s} qMap={data.qMap} /> : <MockSetup questions={data.questions} />;
}

function MockSetup({ questions }: { questions: Question[] }) {
  const mode = MODE_BY_PATH['/mock'];
  const { progress, update, updateSettings } = useProgress();
  const [length, setLength] = useState(SCORED_QUESTIONS);
  const timer = effectiveMockTimer(progress.settings);
  const n = Math.min(length, questions.length);
  const minutes = MOCK_TIMER_MINUTES[timer];
  const scaledMin = minutes == null ? null : Math.round((minutes * n) / SCORED_QUESTIONS);
  const want = blueprintCounts(length);

  const start = () => {
    const chosen = drawBlueprint(questions, n, (qs) => mockOrder(qs, progress));
    const totalMs = scaledMin == null ? null : scaledMin * 60_000;
    update((p) => startSession(p, 'mock', chosen.map((q) => q.id), { timer, length: n },
      { totalMs, endsAt: totalMs == null ? null : Date.now() + totalMs, remainingMs: totalMs ?? 0, paused: false }));
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="mb-5 overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-slate-50 dark:bg-slate-800/60"><tr><th className="px-4 py-2">Category</th><th className="px-4 py-2 text-right">Questions</th><th className="px-4 py-2 text-right text-slate-500 dark:text-slate-400">In bank</th></tr></thead>
          <tbody>
            {CATEGORIES.map((c) => {
              const have = questions.filter((q) => q.category === c.id).length;
              return (
                <tr key={c.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-2"><span className="mr-2 inline-block size-2.5 rounded-full" style={{ backgroundColor: c.color }} />{c.name}</td>
                  <td className="px-4 py-2 text-right font-semibold">{want[c.id]}</td>
                  <td className={`px-4 py-2 text-right ${have < want[c.id] ? 'text-amber-700 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400'}`}>{have}</td>
                </tr>
              );
            })}
            <tr className="border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 font-semibold"><td className="px-4 py-2">Total · pass mark {scaledPassMark(length)}</td><td className="px-4 py-2 text-right">{length}</td><td className="px-4 py-2 text-right text-slate-500 dark:text-slate-400">{questions.length}</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="mb-2 font-semibold">Length</h2>
      <Chips label="Length" value={String(length)} onChange={(v) => setLength(Number(v))}
        options={LENGTHS.map((l) => ({ id: String(l), label: l === SCORED_QUESTIONS ? `Full (${l})` : `Half-size (${l})` }))} />
      <h2 className="mt-5 mb-2 font-semibold">Timer</h2>
      <Chips label="Timer" value={timer} onChange={(v) => updateSettings({ mockTimer: v as MockTimerMode })}
        options={(Object.keys(MOCK_TIMER_LABELS) as MockTimerMode[]).map((m) => ({ id: m, label: MOCK_TIMER_LABELS[m] }))} />

      {n < length && (
        <p className="mt-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 p-3 text-sm text-amber-900 dark:text-amber-200">
          {questions.length} questions are available so far, so this mock will have {n}. More categories are added as each one passes its accuracy check; see the “In bank” column above.
        </p>
      )}
      <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
        <li>No feedback until you submit, just like the real exam.</li>
        <li>{scaledMin == null ? 'Untimed: the clock counts up.' : `${scaledMin} minutes. The clock keeps running if you close the page; use Pause if you need a break.`}</li>
        <li>Flag questions to come back to, and use the navigator to jump around.</li>
      </ul>
      <button type="button" disabled={!n} onClick={start}
        className="mt-6 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
        Start {n}-question mock
      </button>
      <Link to="/results" className="mt-3 block text-center text-sm text-brand-700 dark:text-brand-300 underline">Past mock results</Link>
    </div>
  );
}

function MockRunner({ s, qMap }: { s: ActiveSession; qMap: Map<string, Question> }) {
  const { update } = useProgress();
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const submitted = useRef(false);
  const m = s.mock!;
  const timed = m.totalMs != null;
  const now = useNow(!m.paused);
  const remaining = timed ? (m.paused ? m.remainingMs : (m.endsAt ?? now) - now) : 0;
  const elapsed = timed ? m.totalMs! - remaining : now - Date.parse(s.startedAt);

  const qs = useMemo(() => s.itemIds.map((id) => qMap.get(id)).filter((q): q is Question => !!q), [s.itemIds, qMap]);
  const pos = Math.min(s.index, qs.length - 1);
  const q = qs[pos];
  const ans = (i: number) => s.answers[String(i)];
  const answered = qs.filter((_, i) => ans(i)?.chosen != null).length;
  const flagged = qs.filter((_, i) => ans(i)?.flagged).length;
  const order = useMemo(() => permutation(4, seededRng(hashString(`${s.startedAt}:${pos}`))), [s.startedAt, pos]);

  const submit = () => {
    if (submitted.current) return;
    submitted.current = true;
    const id = `mock-${Date.now()}`;
    const chosen = qs.map((_, i) => ans(i)?.chosen ?? null);
    const result = scoreMock(qs, chosen, qs.map((_, i) => !!ans(i)?.flagged), {
      id,
      startedAt: s.startedAt,
      finishedAt: new Date().toISOString(),
      timeUsedSec: Math.round(Math.min(elapsed, m.totalMs ?? Infinity) / 1000),
    });
    update((p) => {
      qs.forEach((qq, i) => {
        const c = chosen[i];
        if (c != null) recordQuestionAttempt(p, qq.id, c, c === qq.answer, null, 'mock');
      });
      p.mocks.push(result);
      endSession(p, 'mock');
    });
    navigate(`/results/${id}`);
  };

  // Auto-submit when time runs out (also on reload after the deadline passed).
  useEffect(() => {
    if (timed && !m.paused && remaining <= 0) submit();
  });

  const setTimer = (patch: Partial<NonNullable<ActiveSession['mock']>>) =>
    update((p) => { const ss = p.sessions.mock; if (ss?.mock) ss.mock = { ...ss.mock, ...patch }; });
  const pause = () => setTimer({ paused: true, remainingMs: remaining, endsAt: null });
  const resume = () => setTimer({ paused: false, endsAt: Date.now() + m.remainingMs });
  const go = (i: number) => update((p) => gotoIndex(p, 'mock', Math.max(0, Math.min(qs.length - 1, i))));

  const toggleMockFlag = () => update((p) => setSessionAnswer(p, 'mock', pos, { flagged: !ans(pos)?.flagged }));
  useHotkeys({
    ...answerKeys((dp) => update((p) => setSessionAnswer(p, 'mock', pos, { chosen: order[dp] as OptionIndex }))),
    arrowleft: () => go(pos - 1),
    arrowright: () => go(pos + 1),
    enter: () => (pos + 1 < qs.length ? go(pos + 1) : setConfirmOpen(true)),
    f: toggleMockFlag,
    n: () => setNavOpen(true),
  }, !m.paused && !!q);

  if (!q) return <Loading />;
  const low = timed && remaining < 5 * 60_000;

  const navGrid = (inModal: boolean) => (
    <>
      <div className="mb-3 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-1"><span className="size-3 rounded bg-brand-700" /> answered</span>
        <span className="flex items-center gap-1"><span className="size-3 rounded ring-2 ring-amber-500" /> flagged</span>
        <span className="flex items-center gap-1"><span className="size-3 rounded border border-slate-300 dark:border-slate-600" /> not answered</span>
      </div>
      <div className={`grid gap-1.5 ${inModal ? 'grid-cols-6 sm:grid-cols-10' : 'grid-cols-5'}`}>
        {qs.map((_, i) => {
          const a = ans(i);
          return (
            <button key={i} type="button" onClick={() => { go(i); setNavOpen(false); }} aria-label={`Question ${i + 1}${a?.chosen != null ? ', answered' : ''}${a?.flagged ? ', flagged' : ''}`}
              className={`min-h-10 rounded-lg text-sm font-semibold ${a?.chosen != null ? 'bg-brand-700 text-white' : 'border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'} ${a?.flagged ? 'ring-2 ring-amber-500 ring-offset-1' : ''} ${i === pos ? 'outline-2 outline-offset-1 outline-slate-900 dark:outline-slate-100' : ''}`}>
              {i + 1}
            </button>
          );
        })}
      </div>
      <button type="button" onClick={() => { setNavOpen(false); setConfirmOpen(true); }} className="mt-4 min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white">Submit exam</button>
    </>
  );

  return (
    <div className="-mt-2">
      <div className="sticky top-0 z-20 -mx-4 mb-4 flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-4 py-2 backdrop-blur md:-mx-8 md:px-8">
        <span className={`font-mono text-xl font-bold tabular-nums ${low ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'}`} aria-live={low ? 'polite' : 'off'}>
          {timed ? formatDuration(remaining) : formatDuration(elapsed)}
        </span>
        {timed && <button type="button" onClick={pause} className="min-h-11 rounded-lg px-3 text-sm font-medium text-slate-600 dark:text-slate-300 pointer-fine:hover:bg-slate-100 dark:pointer-fine:hover:bg-slate-800">Pause</button>}
        <span className="ml-auto text-sm font-semibold text-slate-700 dark:text-slate-300">Question {pos + 1} of {qs.length}</span>
        <button type="button" onClick={() => setNavOpen(true)} className="min-h-11 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 text-sm font-semibold text-slate-700 dark:text-slate-300 @5xl:hidden">
          Navigator
        </button>
      </div>

      <div className="@5xl:grid @5xl:grid-cols-[minmax(0,1fr)_18rem] @5xl:items-start @5xl:gap-6">
        <div>
          <QuestionCard key={pos} question={{ ...q, category: undefined, subtopic: undefined }} order={order} selected={ans(pos)?.chosen ?? null} revealed={false}
            onSelect={(c: OptionIndex) => update((p) => setSessionAnswer(p, 'mock', pos, { chosen: c }))}
            hint={<ShortcutHint items={[['1–4', 'or A–D answer'], ['← →', 'move'], ['Enter', 'next'], ['F', 'flag'], ['N', 'navigator']]} />}
            footer={
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => go(pos - 1)} disabled={pos === 0} aria-label="Previous question"
                  className="grid size-12 place-items-center rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 disabled:opacity-30"><Icon name="left" /></button>
                <button type="button" aria-pressed={!!ans(pos)?.flagged} onClick={toggleMockFlag}
                  className={`flex min-h-12 flex-1 items-center justify-center gap-1 rounded-xl border font-medium ${ans(pos)?.flagged ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'}`}>
                  <Icon name="flag" className={`size-5 ${ans(pos)?.flagged ? 'fill-amber-400' : ''}`} /> {ans(pos)?.flagged ? 'Flagged' : 'Flag for review'}
                </button>
                {pos + 1 < qs.length ? (
                  <button type="button" onClick={() => go(pos + 1)} aria-label="Next question"
                    className="grid size-12 place-items-center rounded-xl bg-brand-700 text-white"><Icon name="right" /></button>
                ) : (
                  <button type="button" onClick={() => setConfirmOpen(true)} className="min-h-12 rounded-xl bg-brand-700 px-4 font-semibold text-white">Submit</button>
                )}
              </div>
            } />
          <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">{answered} answered · {flagged} flagged · {qs.length - answered} left</p>
        </div>
        <aside className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 @5xl:block" aria-label="Question navigator">
          <h2 className="mb-2 font-semibold">Navigator</h2>
          {navGrid(false)}
        </aside>
      </div>

      <Modal open={navOpen} title="Question navigator" onClose={() => setNavOpen(false)}>
        {navGrid(true)}
      </Modal>

      <Modal open={confirmOpen} title="Submit your mock exam?" onClose={() => setConfirmOpen(false)}>
        {qs.length - answered > 0 && <p className="mb-2 text-amber-800 dark:text-amber-300">You have <strong>{qs.length - answered}</strong> unanswered question{qs.length - answered === 1 ? '' : 's'}. They count as wrong.</p>}
        {flagged > 0 && <p className="mb-2 text-slate-700 dark:text-slate-300">{flagged} question{flagged === 1 ? ' is' : 's are'} flagged for review.</p>}
        <p className="text-slate-600 dark:text-slate-300">You won’t be able to change answers after submitting.</p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setConfirmOpen(false)} className="min-h-12 flex-1 rounded-xl border border-slate-300 dark:border-slate-600 font-medium">Keep going</button>
          <button type="button" onClick={submit} className="min-h-12 flex-1 rounded-xl bg-brand-700 font-semibold text-white">Submit</button>
        </div>
      </Modal>

      {m.paused && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-slate-900/90 dark:bg-slate-950/90 p-6 text-center text-white">
          <p className="text-2xl font-bold">Paused</p>
          <p className="max-w-sm text-slate-300 dark:text-slate-600">{formatDuration(m.remainingMs)} left. The real exam has no pause button, so use this sparingly.</p>
          <button type="button" onClick={resume} className="min-h-12 rounded-xl bg-white dark:bg-slate-900 px-8 font-semibold text-slate-900 dark:text-slate-100">Resume</button>
          <Link to="/" className="text-sm text-slate-300 dark:text-slate-600 underline">Leave for now (stays paused)</Link>
        </div>
      )}
    </div>
  );
}
