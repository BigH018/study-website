import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import Countdown from '../components/Countdown';
import Icon, { type IconName } from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import ReadinessMeter from '../components/ReadinessMeter';
import ScoreChart from '../components/ScoreChart';
import { CATEGORIES } from '../config';
import { useAllContent } from '../hooks/useContent';
import { useProgress } from '../hooks/useProgress';
import { SHOW_UNREVIEWED } from '../lib/content';
import { buildDailyPlan } from '../lib/dailyPlan';
import { todayISO } from '../lib/dates';
import { categoryStats, readiness, streak } from '../lib/scoring';
import { MODES } from '../modes';
import type { ActiveSession, CategoryId } from '../types';

const SESSION_LINKS: Record<string, { label: string; to: string }> = {
  practice: { label: 'Practice session', to: '/practice?resume=1' },
  review: { label: 'Smart Review', to: '/review?resume=1' },
  plan: { label: 'Today’s plan', to: '/plan?resume=1' },
  flashcards: { label: 'Flashcards', to: '/flashcards?resume=1' },
  explain: { label: 'Explain It', to: '/explain?resume=1' },
  cloze: { label: 'Fill in the Blank', to: '/cloze?resume=1' },
  mock: { label: 'Mock exam (timer running!)', to: '/mock' },
};

const card = 'rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700';

export default function Home() {
  const { progress, examDate } = useProgress();
  const { data } = useAllContent();
  const today = todayISO();

  const stats = useMemo(() => categoryStats(data?.questions ?? [], progress), [data, progress]);
  const ready = useMemo(() => readiness(stats, progress.mocks, today), [stats, progress.mocks, today]);
  const plan = useMemo(
    () => (data ? buildDailyPlan(data.questions, data.cards, progress, today, examDate) : null),
    // Recompute on content/date changes, not on every answer (keeps the card stable while studying).
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, today, examDate],
  );
  // A category is live when it has reviewed questions (CLAUDE.md §6.15). Production only loads reviewed items.
  const coverage = useMemo(() => {
    const reviewed = {} as Record<CategoryId, number>;
    const unreviewed = {} as Record<CategoryId, number>;
    for (const c of CATEGORIES) reviewed[c.id] = unreviewed[c.id] = 0;
    for (const q of data?.questions ?? []) (q.reviewed ? reviewed : unreviewed)[q.category]++;
    return { reviewed, unreviewed };
  }, [data]);
  const live = CATEGORIES.filter((c) => coverage.reviewed[c.id] > 0);
  const soon = CATEGORIES.filter((c) => coverage.reviewed[c.id] === 0);

  const todayLog = progress.studyLog[today] ?? { seconds: 0, answered: 0 };
  const days = streak(progress, today);

  const continuing = Object.values(progress.sessions)
    .filter((s): s is ActiveSession => !!s && s.index < s.itemIds.length)
    .filter((s) => !(s.key === 'plan' && s.config?.date !== today))
    .map((s) => {
      const link = s.key.startsWith('case:') ? { label: `Case ${s.key.slice(5)}`, to: `/cases/${s.key.slice(5)}` } : SESSION_LINKS[s.key];
      return link && { ...link, s };
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  const planSession = progress.sessions.plan?.config?.date === today ? progress.sessions.plan : undefined;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 @4xl:grid-cols-2">
        <div className="space-y-4">
          <Countdown />
          <div className="grid grid-cols-3 gap-3 text-center">
            <Stat icon="flame" value={days} label="day streak" />
            <Stat icon="quiz" value={todayLog.answered} label="done today" />
            <Stat icon="timer" value={fmtStudy(todayLog.seconds)} label="studied today" />
          </div>
        </div>

        <section aria-labelledby="plan-h" className={card}>
          <h2 id="plan-h" className="flex items-center gap-2 text-lg font-semibold"><Icon name="calendar" className="size-5 text-brand-700 dark:text-brand-300" /> Today’s plan</h2>
          {plan ? (
            <>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{plan.headline}</p>
              {plan.blocks.length > 0 && !planSession && (
                <ul className="mt-3 space-y-1 text-[15px]">
                  {plan.blocks.map((b) => <li key={b.id} className="flex justify-between"><span>{b.label} <span className="text-slate-500 dark:text-slate-400">· {b.detail}</span></span><span className="font-semibold">{b.items.length}</span></li>)}
                  <li className="pt-1 text-sm text-slate-500 dark:text-slate-400">About {plan.estMinutes} min</li>
                </ul>
              )}
              {planSession && (
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={planSession.index / planSession.itemIds.length} label="Today's plan" />
                  <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">{Math.min(planSession.index, planSession.itemIds.length)}/{planSession.itemIds.length}</span>
                </div>
              )}
              <div className="mt-4 grid gap-2">
                {plan.mockSuggested && (
                  <Link to="/mock" className="flex min-h-12 items-center justify-center rounded-xl bg-brand-700 px-4 font-semibold text-white">Take today’s mock exam</Link>
                )}
                {(plan.blocks.length > 0 || planSession) && (
                  <Link to={planSession ? '/plan?resume=1' : '/plan'}
                    className={`flex min-h-12 items-center justify-center rounded-xl px-4 font-semibold ${plan.mockSuggested ? 'border border-brand-700 dark:border-brand-400 text-brand-800 dark:text-brand-200' : 'bg-brand-700 text-white'}`}>
                    {planSession ? (planSession.index >= planSession.itemIds.length ? 'Plan done ✓ See summary' : 'Continue today’s plan') : 'Start today’s plan'}
                  </Link>
                )}
              </div>
            </>
          ) : <p className="mt-1 text-slate-500 dark:text-slate-400">Loading…</p>}
        </section>
      </div>

      {data && soon.length > 0 && (
        <section aria-labelledby="cov-h" className="rounded-2xl bg-brand-50 dark:bg-brand-950/50 p-5 ring-1 ring-brand-100 dark:ring-brand-900">
          <h2 id="cov-h" className="font-semibold text-brand-800 dark:text-brand-200">What’s covered so far</h2>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            {live.length
              ? <>Live now: <strong>{live.map((c) => c.name).join(', ')}</strong>. </>
              : <>No categories are live yet. </>}
            Coming soon (added as each one passes its accuracy check): {soon.map((c) => c.short).join(' · ')}.
          </p>
          {SHOW_UNREVIEWED && <p className="mt-1 text-xs text-amber-800 dark:text-amber-300">Dev mode: unreviewed content is visible and badged; the live site hides it.</p>}
        </section>
      )}

      {continuing.length > 0 && (
        <section aria-labelledby="cont-h">
          <h2 id="cont-h" className="mb-3 text-lg font-semibold">Continue where you left off</h2>
          <div className="grid gap-2 @3xl:grid-cols-2">
            {continuing.map(({ label, to, s }) => (
              <Link key={s.key} to={to} className="flex min-h-14 items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 px-4 py-3 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
                <span className="flex-1">
                  <span className="block font-semibold text-brand-800 dark:text-brand-200">{label}</span>
                  <ProgressBar value={s.index / s.itemIds.length} className="mt-1.5 h-1.5" label={label} />
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">{s.index}/{s.itemIds.length}</span>
                <Icon name="right" className="size-5 text-brand-700 dark:text-brand-300" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-6 @4xl:grid-cols-2">
        <ReadinessMeter r={ready} />
        <section aria-labelledby="mocks-h" className={card}>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="mocks-h" className="text-lg font-semibold">Mock exam scores</h2>
            <Link to="/results" className="text-sm text-brand-700 dark:text-brand-300 underline">All results</Link>
          </div>
          {progress.mocks.length ? <ScoreChart mocks={progress.mocks} /> : (
            <p className="text-slate-600 dark:text-slate-300">No mocks yet. The plan suggests full mocks 13, 7 and 3 days before the exam. <Link to="/mock" className="text-brand-700 dark:text-brand-300 underline">Take one</Link></p>
          )}
        </section>
      </div>

      <section aria-labelledby="cats-h">
        <h2 id="cats-h" className="mb-3 text-lg font-semibold">Categories</h2>
        <div className="grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3 @6xl:grid-cols-4">
          {CATEGORIES.map((c) => {
            const s = stats[c.id];
            return (
              <CategoryCard key={c.id} cat={c} bankSize={s.bank} answered={s.answered} correctPct={s.answered ? s.correct / s.answered : null}
                mastered={s.mastered} live={coverage.reviewed[c.id] > 0} unreviewed={SHOW_UNREVIEWED ? coverage.unreviewed[c.id] : 0} />
            );
          })}
        </div>
      </section>

      <section aria-labelledby="modes-h">
        <h2 id="modes-h" className="mb-3 text-lg font-semibold">Study modes</h2>
        <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-3 @4xl:grid-cols-5">
          {MODES.map((m) => (
            <Link key={m.path} to={m.path} className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 transition hover:shadow-md">
              <Icon name={m.icon} className="size-7 text-brand-700 dark:text-brand-300" />
              <span className="mt-2 font-semibold leading-tight text-slate-900 dark:text-slate-100">{m.title}</span>
              <span className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{m.method}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-h">
        <h2 id="more-h" className="mb-3 text-lg font-semibold">More</h2>
        <div className="grid gap-3 @3xl:grid-cols-3">
          {MORE.map((l) => (
            <Link key={l.to} to={l.to} className="flex min-h-16 items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 px-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60">
              <Icon name={l.icon} className="size-6 text-brand-700 dark:text-brand-300" />
              <span className="flex-1">
                <span className="block font-medium text-slate-900 dark:text-slate-100">{l.label}</span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">{l.sub}</span>
              </span>
              <Icon name="right" className="size-5 text-slate-400 dark:text-slate-500" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: IconName; value: string | number; label: string }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 px-2 py-3 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <Icon name={icon} className="mx-auto size-5 text-brand-700 dark:text-brand-300" />
      <p className="mt-1 text-xl font-bold">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

function fmtStudy(sec: number): string {
  const m = Math.floor(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

const MORE: { to: string; label: string; sub: string; icon: IconName }[] = [
  { to: '/results', label: 'Mock exam results', sub: 'Scores and wrong-answer review', icon: 'calendar' },
  { to: '/real-mocks', label: '“Real” Mocks', sub: 'Practice exams from other websites', icon: 'external' },
  { to: '/printables', label: 'Printables', sub: 'PDF workbooks for GoodNotes', icon: 'printer' },
  { to: '/settings', label: 'Settings', sub: 'Exam date, timer, backup', icon: 'gear' },
];
