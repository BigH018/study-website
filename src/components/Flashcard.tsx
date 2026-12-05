import { useRef, useState } from 'react';
import { CATEGORY_BY_ID } from '../config';
import { isUnreviewed } from '../lib/content';
import type { Flashcard as FlashcardT } from '../types';
import UnreviewedBadge from './UnreviewedBadge';

interface Props {
  card: FlashcardT;
  flipped: boolean;
  onFlip: () => void;
  /** Horizontal swipe (only fires when flipped): left = Again, right = Good. Pointer events: touch, Pencil and mouse. */
  onSwipe?: (dir: 'left' | 'right') => void;
}

const THRESHOLD = 80;

export default function Flashcard({ card, flipped, onFlip, onSwipe }: Props) {
  const color = CATEGORY_BY_ID[card.category].color;
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [dx, setDx] = useState(0);

  const face = 'absolute inset-0 flex flex-col items-center justify-center overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 p-6 text-center shadow-md ring-1 ring-slate-200 dark:ring-slate-700 backface-hidden';
  const canSwipe = flipped && !!onSwipe;

  return (
    <button type="button"
      onClick={() => { if (swiped.current) { swiped.current = false; return; } onFlip(); }}
      onPointerDown={(e) => {
        swiped.current = false; // a touch swipe produces no click, so reset here rather than in onClick
        start.current = { x: e.clientX, y: e.clientY };
        // Keep receiving moves even if the finger/Pencil leaves the card mid-swipe (iPad Safari).
        if (canSwipe) {
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* pointer already released */ }
        }
      }}
      onPointerMove={(e) => {
        if (!start.current || !canSwipe) return;
        const ddx = e.clientX - start.current.x;
        if (Math.abs(ddx) > Math.abs(e.clientY - start.current.y)) setDx(ddx);
      }}
      onPointerUp={(e) => {
        // Decide from the event itself (not render state) so fast swipes are never missed.
        const s = start.current;
        const ddx = s ? e.clientX - s.x : 0;
        const horizontal = s ? Math.abs(ddx) > Math.abs(e.clientY - s.y) : false;
        if (canSwipe && horizontal && Math.abs(ddx) > THRESHOLD) {
          swiped.current = true;
          onSwipe!(ddx > 0 ? 'right' : 'left');
        } else if (Math.abs(ddx) > 10) swiped.current = true; // a drag that didn't commit shouldn't flip
        start.current = null;
        setDx(0);
      }}
      onPointerCancel={() => { start.current = null; setDx(0); }}
      aria-label={flipped ? 'Show front' : 'Show answer'}
      className="relative block h-80 w-full touch-pan-y select-none perspective-[1200px] @2xl:h-96">
      <div className="h-full w-full transition-transform duration-200" style={{ transform: `translateX(${dx}px) rotate(${dx / 25}deg)` }}>
        <div className={`relative h-full w-full transition-transform duration-500 transform-3d ${flipped ? 'rotate-y-180' : ''}`}>
          <div className={face} style={{ borderTop: `6px solid ${color}` }}>
            {isUnreviewed(card) && <span className="absolute top-3 left-3"><UnreviewedBadge /></span>}
            <span className="mb-3 text-xs font-semibold tracking-wide text-slate-400 dark:text-slate-500 uppercase">{card.kind}</span>
            <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100 @2xl:text-3xl">{card.front}</p>
            <span className="absolute bottom-4 text-sm text-slate-400 dark:text-slate-500">Tap to flip<span className="hidden pointer-fine:inline"> · Space</span></span>
          </div>
          <div className={`${face} rotate-y-180`} style={{ borderTop: `6px solid ${color}` }}>
            <p className="text-lg leading-relaxed text-slate-900 dark:text-slate-100 @2xl:text-xl">{card.back}</p>
            {card.extra && <p className="mt-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-sm text-slate-600 dark:text-slate-300">{card.extra}</p>}
            {canSwipe && <span className="absolute bottom-3 text-xs text-slate-400 dark:text-slate-500 pointer-fine:hidden">← swipe Again · Good swipe →</span>}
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
