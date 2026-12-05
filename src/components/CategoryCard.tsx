import { Link } from 'react-router-dom';
import type { CategoryConfig } from '../config';
import ProgressBar from './ProgressBar';

interface Props {
  cat: CategoryConfig;
  bankSize: number; // questions currently available
  answered: number; // distinct questions attempted
  correctPct: number | null; // latest-attempt accuracy, null if none
  mastered: number;
  live: boolean; // has reviewed content (CLAUDE.md §6.15)
  unreviewed?: number; // dev only: unreviewed questions visible locally
}

export default function CategoryCard({ cat, bankSize, answered, correctPct, mastered, live, unreviewed = 0 }: Props) {
  const coverage = bankSize ? answered / bankSize : 0;
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug text-slate-900 dark:text-slate-100">{cat.name}</h3>
        {live ? (
          <span className="shrink-0 rounded-full bg-green-100 dark:bg-green-900/40 px-2 py-0.5 text-xs font-semibold text-green-800 dark:text-green-300">Live</span>
        ) : (
          <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">Coming soon</span>
        )}
      </div>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{cat.examItems} of 150 exam questions</p>
      {(live || bankSize > 0) && (
        <>
          <ProgressBar value={coverage} color={cat.color} className="mt-3 h-2" label={`${cat.name} answered`} />
          <dl className="mt-2 grid grid-cols-3 gap-1 text-sm">
            <div><dt className="text-slate-500 dark:text-slate-400">Answered</dt><dd className="font-semibold">{Math.round(coverage * 100)}%</dd></div>
            <div><dt className="text-slate-500 dark:text-slate-400">Correct</dt><dd className="font-semibold">{correctPct == null ? '—' : `${Math.round(correctPct * 100)}%`}</dd></div>
            <div><dt className="text-slate-500 dark:text-slate-400">Mastered</dt><dd className="font-semibold">{mastered}</dd></div>
          </dl>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {bankSize} / {cat.bankTarget} questions{unreviewed > 0 && <span className="text-amber-700 dark:text-amber-300"> · {unreviewed} unreviewed (dev)</span>}
          </p>
        </>
      )}
    </>
  );
  const cls = `block rounded-2xl border-l-[6px] bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 ${live || bankSize > 0 ? 'transition hover:shadow-md' : 'opacity-70'}`;
  return bankSize > 0 ? (
    <Link to={`/practice?cat=${cat.id}`} className={cls} style={{ borderLeftColor: cat.color }}>{body}</Link>
  ) : (
    <div className={cls} style={{ borderLeftColor: cat.color }}>{body}</div>
  );
}
