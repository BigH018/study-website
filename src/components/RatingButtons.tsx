import type { FlashRating } from '../types';

const RATINGS: { value: FlashRating; label: string; cls: string }[] = [
  { value: 'again', label: 'Again', cls: 'border-red-500 text-red-700 hover:bg-red-50' },
  { value: 'hard', label: 'Hard', cls: 'border-amber-500 text-amber-800 hover:bg-amber-50' },
  { value: 'good', label: 'Good', cls: 'border-green-600 text-green-800 hover:bg-green-50' },
  { value: 'easy', label: 'Easy', cls: 'border-brand-700 text-brand-800 hover:bg-brand-50' },
];

export default function RatingButtons({ onRate }: { onRate: (r: FlashRating) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {RATINGS.map((r) => (
        <button key={r.value} type="button" onClick={() => onRate(r.value)}
          className={`min-h-12 rounded-xl border-2 bg-white font-semibold ${r.cls}`}>
          {r.label}
        </button>
      ))}
    </div>
  );
}
