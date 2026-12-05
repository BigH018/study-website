import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Chips from '../components/Chips';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import ContinueBanner from '../components/ContinueBanner';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import StudyRunner from '../components/StudyRunner';
import { CATEGORY_IDS, isCategoryId } from '../config';
import { ecoLabel, ECO } from '../eco';
import { useAllContent } from '../hooks/useContent';
import { useProgress } from '../hooks/useProgress';
import { drawBlueprint, prioritize } from '../lib/blueprint';
import { endSession, startSession } from '../lib/progressOps';
import { MODE_BY_PATH } from '../modes';
import type { CategoryId, Question } from '../types';

const COUNTS = [10, 25, 50];
type Pool = 'all' | 'unseen' | 'wrong' | 'flagged';
const POOLS: { id: Pool; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unseen', label: 'Unseen' },
  { id: 'wrong', label: 'Got wrong' },
  { id: 'flagged', label: 'Flagged' },
];

/** Re-mount when ?cat= / ?sub= change, so links that only change the query (e.g. from Notes) apply. */
export default function PracticeRoute() {
  const [params] = useSearchParams();
  return <Practice key={`${params.get('cat') ?? ''}|${params.get('sub') ?? ''}`} />;
}

function Practice() {
  const mode = MODE_BY_PATH['/practice'];
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { progress, update } = useProgress();
  const { data, loading } = useAllContent();

  const initialCat = params.get('cat');
  const [cat, setCat] = useState<CategoryChoice>(isCategoryId(initialCat) ? initialCat : 'mixed');
  const [sub, setSub] = useState<string>(params.get('sub') ?? '');
  const [count, setCount] = useState(10);
  const [pool, setPool] = useState<Pool>('all');
  const [running, setRunning] = useState(() => params.get('resume') === '1');

  const session = progress.sessions.practice;
  // "Practice my wrong answers" (from Results) passes explicit ids in router state.
  const presetIds = (location.state as { ids?: string[] } | null)?.ids;

  const filtered = useMemo(() => {
    const all = data?.questions ?? [];
    return all.filter((q) => {
      if (cat !== 'mixed' && q.category !== cat) return false;
      if (sub && q.subtopic !== sub) return false;
      const qp = progress.questions[q.id];
      if (pool === 'unseen') return !qp?.attempts.length;
      if (pool === 'wrong') return qp?.attempts.at(-1)?.correct === false;
      if (pool === 'flagged') return !!qp?.flagged;
      return true;
    });
  }, [data, cat, sub, pool, progress.questions]);

  const counts = useMemo(() => {
    const c = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<CategoryId, number>;
    for (const q of data?.questions ?? []) c[q.category]++;
    return c;
  }, [data]);

  if (loading || !data) return <Loading />;

  const begin = (qs: Question[], config: Record<string, unknown>) => {
    update((p) => startSession(p, 'practice', qs.map((q) => `q:${q.id}`), config));
    setRunning(true);
  };

  if (presetIds?.length && !running) {
    const qs = presetIds.map((id) => data.qMap.get(id)).filter((q): q is Question => !!q);
    return (
      <div>
        <PageHeader title="Practice my wrong answers" method={mode.method} />
        <p className="mb-4 text-slate-600 dark:text-slate-300">{qs.length} question{qs.length === 1 ? '' : 's'} from your mock exam.</p>
        <button type="button" onClick={() => { begin(qs, { source: 'mock-wrong' }); navigate('.', { replace: true, state: null }); }}
          className="min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white">Start</button>
      </div>
    );
  }

  if (running && session) {
    return (
      <StudyRunner sessionKey="practice" mode="practice" questions={data.qMap} cards={data.fMap}
        onExit={() => setRunning(false)} onFinish={() => setRunning(false)} />
    );
  }

  const start = () => {
    const n = Math.min(count, filtered.length);
    const qs = cat === 'mixed' && !sub ? drawBlueprint(filtered, n, (x) => prioritize(x, progress)) : prioritize(filtered, progress).slice(0, n);
    begin(qs, { cat, sub, pool });
  };
  const n = Math.min(count, filtered.length);

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {session && (
        <ContinueBanner label="Unfinished practice session" pos={session.index} total={session.itemIds.length}
          onContinue={() => setRunning(true)} onDiscard={() => update((p) => endSession(p, 'practice'))} />
      )}

      <h2 className="mb-2 font-semibold">Category</h2>
      <CategoryPicker value={cat} onChange={(v) => { setCat(v); setSub(''); }} counts={counts} />

      {cat !== 'mixed' && (
        <>
          <h2 className="mt-5 mb-2 font-semibold">Subtopic <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span></h2>
          <select value={sub} onChange={(e) => setSub(e.target.value)} aria-label="Subtopic"
            className="min-h-11 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 text-[16px]">
            <option value="">All subtopics</option>
            {ECO[cat].map((t) => <option key={t.code} value={t.code}>{t.code} · {t.label}</option>)}
          </select>
        </>
      )}
      {cat === 'mixed' && sub && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Subtopic: {sub} · {ecoLabel(sub)} <button type="button" className="ml-1 text-brand-700 dark:text-brand-300 underline" onClick={() => setSub('')}>clear</button></p>}

      <h2 className="mt-5 mb-2 font-semibold">Which questions</h2>
      <Chips options={POOLS.map((p) => ({ id: p.id, label: p.label }))} value={pool} onChange={(v) => setPool(v as Pool)} />

      <h2 className="mt-5 mb-2 font-semibold">How many</h2>
      <Chips options={COUNTS.map((c) => ({ id: String(c), label: String(c) }))} value={String(count)} onChange={(v) => setCount(Number(v))} />

      <button type="button" disabled={!n} onClick={start}
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-700 px-4 text-lg font-semibold text-white hover:bg-brand-800 disabled:bg-slate-300 dark:disabled:bg-slate-700">
        Start {n} question{n === 1 ? '' : 's'}
      </button>
      {!n && <p className="mt-3 text-center text-slate-500 dark:text-slate-400">No questions match this selection yet.</p>}
      {session && n > 0 && <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">Starting a new session replaces the unfinished one.</p>}
    </div>
  );
}
