import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { CATEGORY_IDS, isCategoryId } from '../config';
import { useAsync } from '../hooks/useAsync';
import { loadAllQuestions } from '../lib/content';
import { permutation, shuffle } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { CategoryId, OptionIndex, Question } from '../types';

// Stage 1: a working quiz loop on sample data (no saving yet).
// Stage 2 adds confidence rating, progress saving, SR updates, blueprint-weighted Mixed mode and resume.

const COUNTS = [5, 10, 25, 50];

export default function Practice() {
  const mode = MODE_BY_PATH['/practice'];
  const [params] = useSearchParams();
  const initialCat = params.get('cat');
  const sub = params.get('sub');
  const [cat, setCat] = useState<CategoryChoice>(isCategoryId(initialCat) ? initialCat : 'mixed');
  const [count, setCount] = useState(10);
  const [session, setSession] = useState<{ items: Question[]; orders: number[][] } | null>(null);
  const { data: all, loading } = useAsync(loadAllQuestions, []);

  const counts = useMemo(() => {
    const c = Object.fromEntries(CATEGORY_IDS.map((id) => [id, 0])) as Record<CategoryId, number>;
    for (const q of all ?? []) c[q.category]++;
    return c;
  }, [all]);

  if (loading) return <Loading />;

  if (session) return <QuizRun session={session} onExit={() => setSession(null)} />;

  const pool = (all ?? []).filter((q) => (cat === 'mixed' || q.category === cat) && (!sub || q.subtopic === sub));

  const start = () => {
    const items = shuffle(pool).slice(0, count);
    setSession({ items, orders: items.map(() => permutation(4)) });
  };

  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {sub && <p className="mb-4 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">Filtered to subtopic {sub}</p>}
      <h2 className="mb-2 font-semibold">Category</h2>
      <CategoryPicker value={cat} onChange={setCat} counts={counts} />
      <h2 className="mt-5 mb-2 font-semibold">Number of questions</h2>
      <div className="flex flex-wrap gap-2">
        {COUNTS.map((n) => (
          <button key={n} type="button" onClick={() => setCount(n)} aria-pressed={count === n}
            className={`min-h-11 min-w-14 rounded-xl border px-4 font-semibold ${count === n ? 'border-brand-700 bg-brand-50 text-brand-800 ring-1 ring-brand-700' : 'border-slate-200 bg-white'}`}>
            {n}
          </button>
        ))}
      </div>
      <button type="button" disabled={!pool.length} onClick={start}
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-700 px-4 text-lg font-semibold text-white hover:bg-brand-800 disabled:bg-slate-300">
        Start {Math.min(count, pool.length)} question{Math.min(count, pool.length) === 1 ? '' : 's'}
      </button>
      {!pool.length && <p className="mt-3 text-center text-slate-500">No questions in this selection yet.</p>}
    </div>
  );
}

function QuizRun({ session, onExit }: { session: { items: Question[]; orders: number[][] }; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState<OptionIndex | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const done = i >= session.items.length;

  if (done) {
    return (
      <EmptyState title={`You scored ${score} / ${session.items.length}`}>
        <button type="button" onClick={onExit} className="mt-4 min-h-12 rounded-xl bg-brand-700 px-6 font-semibold text-white">Back to setup</button>
      </EmptyState>
    );
  }

  const q = session.items[i];
  const check = () => {
    if (selected == null) return;
    setRevealed(true);
    if (selected === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setI((n) => n + 1);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <button type="button" onClick={onExit} className="min-h-11 rounded-lg px-2 text-sm font-medium text-slate-600 hover:bg-slate-100">End</button>
        <ProgressBar value={i / session.items.length} label="Session progress" />
        <span className="shrink-0 text-sm font-medium text-slate-600">{i + 1} / {session.items.length}</span>
      </div>
      <QuestionCard question={q} order={session.orders[i]} selected={selected} revealed={revealed} onSelect={setSelected}
        footer={
          revealed ? (
            <button type="button" onClick={next} className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white hover:bg-brand-800">
              {i + 1 === session.items.length ? 'Finish' : 'Next question'}
            </button>
          ) : (
            <button type="button" onClick={check} disabled={selected == null}
              className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white hover:bg-brand-800 disabled:bg-slate-300">
              Check answer
            </button>
          )
        } />
    </div>
  );
}
