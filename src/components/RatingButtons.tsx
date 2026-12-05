import type { FlashRating } from '../types';

const RATINGS: { value: FlashRating; label: string; cls: string }[] = [
  { value: 'again', label: 'Again', cls: 'border-red-500 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40' },
  { value: 'hard', label: 'Hard', cls: 'border-amber-500 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40' },
  { value: 'good', label: 'Good', cls: 'border-green-600 dark:border-green-500 text-green-800 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950/40' },
  { value: 'easy', label: 'Easy', cls: 'border-brand-700 dark:border-brand-400 text-brand-800 dark:text-brand-200 hover:bg-brand-50 dark:hover:bg-brand-950/50' },
];

export default function RatingButtons({ onRate }: { onRate: (r: FlashRating) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {RATINGS.map((r) => (
        <button key={r.value} type="button" onClick={() => onRate(r.value)}
          className={`min-h-12 rounded-xl border-2 bg-white dark:bg-slate-900 font-semibold ${r.cls}`}>
          {r.label}
        </button>
      ))}
    </div>
  );
}
