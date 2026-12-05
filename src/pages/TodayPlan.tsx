import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import StudyRunner, { type RunnerBlock } from '../components/StudyRunner';
import { useAllContent } from '../hooks/useContent';
import { useProgress } from '../hooks/useProgress';
import { buildDailyPlan } from '../lib/dailyPlan';
import { todayISO } from '../lib/dates';
import { startSession } from '../lib/progressOps';

export default function TodayPlan() {
  const [params] = useSearchParams();
  const { progress, update, examDate } = useProgress();
  const { data, loading } = useAllContent();
  const [running, setRunning] = useState(() => params.get('resume') === '1');
  const today = todayISO();
  const session = progress.sessions.plan;
  const sessionToday = session && session.config?.date === today ? session : undefined;

  // Build once per visit (not on every answer) so the plan doesn't shift under the user.
  const plan = useMemo(
    () => (data ? buildDailyPlan(data.questions, data.cards, progress, today, examDate) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, today, examDate],
  );

  if (loading || !data || !plan) return <Loading />;

  if (running && sessionToday) {
    return <StudyRunner sessionKey="plan" mode="plan" requeueWrong questions={data.qMap} cards={data.fMap}
      onExit={() => setRunning(false)} onFinish={() => setRunning(false)} />;
  }

  const start = () => {
    let i = 0;
    const blocks: RunnerBlock[] = plan.blocks.map((b) => {
      const r = { label: b.label, start: i, end: i + b.items.length };
      i += b.items.length;
      return r;
    });
    update((p) => startSession(p, 'plan', plan.blocks.flatMap((b) => b.items), { date: today, blocks }));
    setRunning(true);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Today’s plan" method={plan.daysLeft > 0 ? `${plan.daysLeft} day${plan.daysLeft === 1 ? '' : 's'} to the exam` : undefined}>
        {plan.headline}
      </PageHeader>

      {plan.mockSuggested && (
        <section className="mb-4 rounded-2xl bg-brand-700 p-5 text-white">
          <p className="text-lg font-semibold">Full mock exam today</p>
          <p className="text-brand-100">150 questions in exam proportions. Treat it like the real thing.</p>
          <Link to="/mock" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-white dark:bg-slate-900 px-5 font-semibold text-brand-800 dark:text-brand-200">Go to mock exam</Link>
        </section>
      )}

      {sessionToday ? (
        <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
          {sessionToday.index >= sessionToday.itemIds.length ? (
            <p className="font-semibold text-green-700 dark:text-green-400">Today’s plan is complete ✓</p>
          ) : (
            <p className="font-semibold">In progress: {sessionToday.index} / {sessionToday.itemIds.length}</p>
          )}
          <button type="button" onClick={() => setRunning(true)} className="mt-3 min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white">
            {sessionToday.index >= sessionToday.itemIds.length ? 'See summary' : 'Continue'}
          </button>
        </section>
      ) : plan.blocks.length ? (
        <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
          <ol className="space-y-3">
            {plan.blocks.map((b, i) => (
              <li key={b.id} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 dark:bg-brand-950/50 font-bold text-brand-800 dark:text-brand-200">{i + 1}</span>
                <div>
                  <p className="font-semibold">{b.label} <span className="font-normal text-slate-500 dark:text-slate-400">· {b.items.length}</span></p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{b.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">About {plan.estMinutes} min. Your place is saved as you go.</p>
          <button type="button" onClick={start} className="mt-3 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white">Start today’s plan</button>
        </section>
      ) : (
        <EmptyState title={plan.kind === 'exam-day' || plan.kind === 'exam-over' ? 'Good luck!' : 'All caught up'}>
          <p>{plan.kind === 'normal' ? 'Try Explain It or a case walkthrough.' : ''}</p>
        </EmptyState>
      )}
    </div>
  );
}
