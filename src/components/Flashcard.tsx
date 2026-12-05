import { useRef, useState } from 'react';
import { CATEGORY_BY_ID } from '../config';
import type { Flashcard as FlashcardT } from '../types';

interface Props {
  card: FlashcardT;
  flipped: boolean;
  onFlip: () => void;
  /** Horizontal swipe (only fires when flipped): left = Again, right = Good. */
  onSwipe?: (dir: 'left' | 'right') => void;
}

const THRESHOLD = 80;

export default function Flashcard({ card, flipped, onFlip, onSwipe }: Props) {
  const color = CATEGORY_BY_ID[card.category].color;
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [dx, setDx] = useState(0);

  const face = 'absolute inset-0 flex flex-col items-center justify-center overflow-y-auto rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-slate-200 backface-hidden';
  const canSwipe = flipped && !!onSwipe;

  return (
    <button type="button"
      onClick={() => { if (swiped.current) { swiped.current = false; return; } onFlip(); }}
      onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }}
      onPointerMove={(e) => {
        if (!start.current || !canSwipe) return;
        const ddx = e.clientX - start.current.x;
        if (Math.abs(ddx) > Math.abs(e.clientY - start.current.y)) setDx(ddx);
      }}
      onPointerUp={() => {
        if (canSwipe && Math.abs(dx) > THRESHOLD) {
          swiped.current = true;
          onSwipe!(dx > 0 ? 'right' : 'left');
        } else if (Math.abs(dx) > 10) swiped.current = true; // a drag that didn't commit shouldn't flip
        start.current = null;
        setDx(0);
      }}
      onPointerCancel={() => { start.current = null; setDx(0); }}
      aria-label={flipped ? 'Show front' : 'Show answer'}
      className="relative block h-72 w-full touch-pan-y select-none perspective-[1200px] sm:h-80">
      <div className="h-full w-full transition-transform duration-200" style={{ transform: `translateX(${dx}px) rotate(${dx / 25}deg)` }}>
        <div className={`relative h-full w-full transition-transform duration-500 transform-3d ${flipped ? 'rotate-y-180' : ''}`}>
          <div className={face} style={{ borderTop: `6px solid ${color}` }}>
            <span className="mb-3 text-xs font-semibold tracking-wide text-slate-400 uppercase">{card.kind}</span>
            <p className="text-2xl font-semibold text-slate-900">{card.front}</p>
            <span className="absolute bottom-4 text-sm text-slate-400">Tap to flip</span>
          </div>
          <div className={`${face} rotate-y-180`} style={{ borderTop: `6px solid ${color}` }}>
            <p className="text-lg leading-relaxed text-slate-900">{card.back}</p>
            {card.extra && <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">{card.extra}</p>}
            {canSwipe && <span className="absolute bottom-3 text-xs text-slate-400">← swipe Again · Good swipe →</span>}
          </div>
        </div>
      </div>
      {canSwipe && Math.abs(dx) > 20 && (
        <span className={`pointer-events-none absolute top-4 rounded-lg px-3 py-1 text-sm font-bold text-white ${dx > 0 ? 'right-4 bg-green-600' : 'left-4 bg-red-500'}`}>
          {dx > 0 ? 'GOOD' : 'AGAIN'}
        </span>
      )}
    </button>
  );
}
