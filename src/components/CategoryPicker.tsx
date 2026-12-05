import { CATEGORIES } from '../config';
import type { CategoryId } from '../types';

export type CategoryChoice = CategoryId | 'mixed';

interface Props {
  value: CategoryChoice;
  onChange: (v: CategoryChoice) => void;
  allowMixed?: boolean;
  counts?: Partial<Record<CategoryId, number>>; // show item counts per category
  mixedLabel?: string;
}

/** Large, wrap-friendly category buttons (good tap targets on phones). */
export default function CategoryPicker({ value, onChange, allowMixed = true, counts, mixedLabel = 'Mixed — all categories in exam proportions' }: Props) {
  const base = 'flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-left text-[15px] font-medium transition-colors';
  const on = 'border-brand-700 dark:border-brand-400 bg-brand-50 dark:bg-brand-950/50 text-brand-800 dark:text-brand-200 ring-1 ring-brand-700 dark:ring-brand-400';
  const off = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600';
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 @4xl:grid-cols-4" role="radiogroup" aria-label="Category">
      {allowMixed && (
        <button type="button" role="radio" aria-checked={value === 'mixed'} onClick={() => onChange('mixed')}
          className={`${base} col-span-2 sm:col-span-3 @4xl:col-span-4 ${value === 'mixed' ? on : off}`}>
          <span className="flex gap-0.5" aria-hidden>
            {CATEGORIES.map((c) => <span key={c.id} className="h-3 w-1.5 rounded-sm" style={{ backgroundColor: c.color }} />)}
          </span>
          {mixedLabel}
        </button>
      )}
      {CATEGORIES.map((c) => (
        <button key={c.id} type="button" role="radio" aria-checked={value === c.id} onClick={() => onChange(c.id)}
          className={`${base} ${value === c.id ? on : off}`}>
          <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: c.color }} aria-hidden />
          <span className="flex-1 leading-tight">{c.short}</span>
          {counts && <span className="text-sm text-slate-500 dark:text-slate-400">{counts[c.id] ?? 0}</span>}
        </button>
      ))}
    </div>
  );
}
