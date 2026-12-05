import { CATEGORY_BY_ID } from '../config';
import type { CategoryId } from '../types';

export default function CategoryChip({ cat, full = false }: { cat: CategoryId; full?: boolean }) {
  const c = CATEGORY_BY_ID[cat];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
      <span className="size-2.5 rounded-full" style={{ backgroundColor: c.color }} aria-hidden />
      {full ? c.name : c.short}
    </span>
  );
}
