import { CATEGORY_BY_ID } from '../config';
import type { Flashcard as FlashcardT } from '../types';

interface Props {
  card: FlashcardT;
  flipped: boolean;
  onFlip: () => void;
}

/** Tap-to-flip card with a 3D flip. Swipe-to-rate is added in Stage 2. */
export default function Flashcard({ card, flipped, onFlip }: Props) {
  const color = CATEGORY_BY_ID[card.category].color;
  const face = 'absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-slate-200 backface-hidden';
  return (
    <button type="button" onClick={onFlip} aria-label={flipped ? 'Show front' : 'Show answer'}
      className="block h-72 w-full perspective-[1200px] sm:h-80">
      <div className={`relative h-full w-full transition-transform duration-500 transform-3d ${flipped ? 'rotate-y-180' : ''}`}>
        <div className={face} style={{ borderTop: `6px solid ${color}` }}>
          <span className="mb-3 text-xs font-semibold tracking-wide text-slate-400 uppercase">{card.kind}</span>
          <p className="text-2xl font-semibold text-slate-900">{card.front}</p>
          <span className="absolute bottom-4 text-sm text-slate-400">Tap to flip</span>
        </div>
        <div className={`${face} rotate-y-180`} style={{ borderTop: `6px solid ${color}` }}>
          <p className="text-lg leading-relaxed text-slate-900">{card.back}</p>
          {card.extra && <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">{card.extra}</p>}
        </div>
      </div>
    </button>
  );
}
