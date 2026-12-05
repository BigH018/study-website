import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import ScoreChart from '../components/ScoreChart';
import { CATEGORIES, SCORED_QUESTIONS } from '../config';
import { useAllContent } from '../hooks/useContent';
import { formatDuration } from '../hooks/useNow';
import { useProgress } from '../hooks/useProgress';
import type { MockResult } from '../types';

const fmtDate = (iso: string) => new Date(iso).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

export default function Results() {
  const { id } = useParams();
  const { progress } = useProgress();
  const mock = id ? progress.mocks.find((m) => m.id === id) : undefined;
  if (id && mock) return <ResultDetail m={mock} />;

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Mock exam results" />
      {progress.mocks.length === 0 ? (
        <EmptyState title="No mock exams yet">
          <Link to="/mock" className="text-brand-700 dark:text-brand-300 underline">Take your first mock exam</Link>
        </EmptyState>
      ) : (
        <>
          <section className="mb-5 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
            <h2 className="mb-2 font-semibold">Scores over time (out of {SCORED_QUESTIONS})</h2>
            <ScoreChart mocks={progress.mocks} />
          </section>
          <div className="space-y-2">
            {[...progress.mocks].reverse().map((m) => {
              const pass = m.correct >= m.passMark;
              return (
                <Link key={m.id} to={`/results/${m.id}`} className="flex min-h-16 items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:shadow-md">
                  <span className={`rounded-lg px-2 py-1 text-sm font-bold ${pass ? 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'}`}>{pass ? 'PASS' : 'NOT YET'}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{m.correct} / {m.total}</span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400">{fmtDate(m.finishedAt)}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function ResultDetail({ m }: { m: MockResult }) {
  const navigate = useNavigate();
  const { data, loading } = useAllContent();
  const [showWrong, setShowWrong] = useState(false);
  const pass = m.correct >= m.passMark;
  const wrong = m.answers.filter((a) => !a.correct);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link to="/results" className="text-sm font-medium text-brand-700 dark:text-brand-300">← All results</Link>
      <section className={`rounded-2xl p-5 text-white ${pass ? 'bg-green-700' : 'bg-slate-800'}`}>
        <p className="text-sm opacity-80">{fmtDate(m.finishedAt)} · {formatDuration(m.timeUsedSec * 1000)} used</p>
        <p className="mt-1 text-4xl font-bold">{m.correct} <span className="text-2xl font-semibold opacity-80">/ {m.total}</span></p>
        <p className="mt-1 text-lg font-semibold">{pass ? 'PASS' : 'Not yet'}: pass mark {m.passMark}{m.total !== SCORED_QUESTIONS ? ` (scaled from 98/150)` : ''}</p>
        {!pass && <p className="mt-1 opacity-90">{m.passMark - m.correct} more correct answer{m.passMark - m.correct === 1 ? '' : 's'} needed.</p>}
      </section>

      <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
        <h2 className="mb-3 text-lg font-semibold">By category</h2>
        <div className="space-y-3">
          {CATEGORIES.filter((c) => m.byCategory[c.id]?.total).map((c) => {
            const r = m.byCategory[c.id];
            return (
              <div key={c.id}>
                <div className="flex justify-between text-sm"><span className="font-medium">{c.name}</span><span>{r.correct}/{r.total} · {Math.round((r.correct / r.total) * 100)}%</span></div>
                <ProgressBar value={r.correct / r.total} color={c.color} className="mt-1 h-2.5" label={c.name} />
              </div>
            );
          })}
        </div>
      </section>

      {wrong.length > 0 && (
        <section className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => setShowWrong((v) => !v)} className="min-h-12 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-semibold">
              {showWrong ? 'Hide' : 'Review'} my wrong answers ({wrong.length})
            </button>
            <button type="button" onClick={() => navigate('/practice', { state: { ids: wrong.map((a) => a.qid) } })}
              className="min-h-12 rounded-xl bg-brand-700 font-semibold text-white">Practice my wrong answers</button>
          </div>
          {showWrong && (loading || !data ? <Loading /> : wrong.map((a) => {
            const q = data.qMap.get(a.qid);
            if (!q) return null;
            return <QuestionCard key={a.qid} question={q} selected={a.chosen} revealed />;
          }))}
        </section>
      )}
    </div>
  );
}
