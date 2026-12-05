import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ContinueBanner from '../components/ContinueBanner';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import StudyRunner from '../components/StudyRunner';
import { LEITNER_INTERVALS } from '../config';
import { useAllContent } from '../hooks/useContent';
import { useProgress } from '../hooks/useProgress';
import { dueItems } from '../lib/dailyPlan';
import { addDays, todayISO } from '../lib/dates';
import { isDue } from '../lib/leitner';
import { endSession, startSession } from '../lib/progressOps';
import { MODE_BY_PATH } from '../modes';
import type { Box } from '../types';

export default function SmartReview() {
  const mode = MODE_BY_PATH['/review'];
  const [params] = useSearchParams();
  const { progress, update } = useProgress();
  const { data, loading } = useAllContent();
  const [running, setRunning] = useState(() => params.get('resume') === '1');
  const today = todayISO();
  const session = progress.sessions.review;

  const due = useMemo(() => (data ? dueItems(data.questions, data.cards, progress, today) : []), [data, progress, today]);
  const boxes = useMemo(() => {
    const q = [0, 0, 0, 0, 0];
    const f = [0, 0, 0, 0, 0];
    for (const v of Object.values(progress.questions)) if (v.sr) q[v.sr.box - 1]++;
    for (const v of Object.values(progress.flashcards)) f[v.box - 1]++;
    return { q, f };
  }, [progress]);
  const tomorrow = useMemo(() => {
    const t = addDays(today, 1);
    return [...Object.values(progress.questions).map((v) => v.sr), ...Object.values(progress.flashcards)]
      .filter((sr) => sr && sr.due === t && !isDue(sr, today)).length;
  }, [progress, today]);

  if (loading || !data) return <Loading />;

  if (running && session) {
    return <StudyRunner sessionKey="review" mode="review" requeueWrong questions={data.qMap} cards={data.fMap}
      onExit={() => setRunning(false)} onFinish={() => setRunning(false)} />;
  }

  const dueQ = due.filter((r) => r.startsWith('q:')).length;
  const dueF = due.length - dueQ;

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {session && (
        <ContinueBanner label="Unfinished review" pos={session.index} total={session.itemIds.length}
          onContinue={() => setRunning(true)} onDiscard={() => update((p) => endSession(p, 'review'))} />
      )}

      {due.length ? (
        <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
          <p className="text-3xl font-bold">{due.length} <span className="text-lg font-semibold text-slate-600 dark:text-slate-300">due today</span></p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">{dueQ} question{dueQ === 1 ? '' : 's'} · {dueF} flashcard{dueF === 1 ? '' : 's'}</p>
          <button type="button" onClick={() => { update((p) => startSession(p, 'review', due)); setRunning(true); }}
            className="mt-4 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white">Start review</button>
        </section>
      ) : (
        <EmptyState title="Nothing due right now ✓">
          <p>{tomorrow ? `${tomorrow} item${tomorrow === 1 ? '' : 's'} due tomorrow.` : 'Answer questions or rate flashcards to fill your review queue.'}</p>
          <Link to="/practice" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-brand-700 px-5 font-semibold text-white">Practice new questions</Link>
        </EmptyState>
      )}

      <h2 className="mt-6 mb-2 text-lg font-semibold">Your Leitner boxes</h2>
      <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-slate-50 dark:bg-slate-800/60"><tr><th className="px-3 py-2">Box</th><th className="px-3 py-2">Reviewed</th><th className="px-3 py-2 text-right">Questions</th><th className="px-3 py-2 text-right">Cards</th></tr></thead>
          <tbody>
            {([1, 2, 3, 4, 5] as Box[]).map((b) => (
              <tr key={b} className="border-t border-slate-100 dark:border-slate-800">
                <td className="px-3 py-2 font-semibold">{b === 5 ? '5 ✓' : b}</td>
                <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{b === 5 ? 'Mastered' : LEITNER_INTERVALS[b as 1] === 0 ? 'Same day' : `Every ${LEITNER_INTERVALS[b as 1]} day${LEITNER_INTERVALS[b as 1] === 1 ? '' : 's'}`}</td>
                <td className="px-3 py-2 text-right">{boxes.q[b - 1]}</td>
                <td className="px-3 py-2 text-right">{boxes.f[b - 1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Wrong → back to box 1. Right → up one box. Only answers marked “Sure” can reach Mastered; a correct guess doesn’t move up.</p>
    </div>
  );
}
