import { Link } from 'react-router-dom';
import type { CategoryConfig } from '../config';
import ProgressBar from './ProgressBar';

interface Props {
  cat: CategoryConfig;
  bankSize: number; // questions currently in the bank
  answered: number; // distinct questions attempted
  correctPct: number | null; // latest-attempt accuracy, null if none
  mastered: number;
}

export default function CategoryCard({ cat, bankSize, answered, correctPct, mastered }: Props) {
  const coverage = bankSize ? answered / bankSize : 0;
  return (
    <Link to={`/practice?cat=${cat.id}`}
      className="block rounded-2xl border-l-[6px] bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
      style={{ borderLeftColor: cat.color }}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug text-slate-900">{cat.name}</h3>
        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600" title="Scored items on the real exam">
          {cat.examItems} on exam
        </span>
      </div>
      <ProgressBar value={coverage} color={cat.color} className="mt-3 h-2" label={`${cat.name} answered`} />
      <dl className="mt-2 grid grid-cols-3 gap-1 text-sm">
        <div><dt className="text-slate-500">Answered</dt><dd className="font-semibold">{Math.round(coverage * 100)}%</dd></div>
        <div><dt className="text-slate-500">Correct</dt><dd className="font-semibold">{correctPct == null ? '—' : `${Math.round(correctPct * 100)}%`}</dd></div>
        <div><dt className="text-slate-500">Mastered</dt><dd className="font-semibold">{mastered}</dd></div>
      </dl>
      <p className="mt-1 text-xs text-slate-400">{bankSize} / {cat.bankTarget} questions in bank</p>
    </Link>
  );
}
