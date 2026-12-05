import { useMemo, useState } from 'react';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import ComingSoon from '../components/ComingSoon';
import EmptyState from '../components/EmptyState';
import Flashcard from '../components/Flashcard';
import Icon from '../components/Icon';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import { useAsync } from '../hooks/useAsync';
import { loadAllFlashcards } from '../lib/content';
import { MODE_BY_PATH } from '../modes';
import type { CategoryId } from '../types';

export default function Flashcards() {
  const mode = MODE_BY_PATH['/flashcards'];
  const { data: all, loading } = useAsync(loadAllFlashcards, []);
  const [cat, setCat] = useState<CategoryChoice>('mixed');
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => (all ?? []).filter((c) => cat === 'mixed' || c.category === cat), [all, cat]);
  const counts = useMemo(() => {
    const c: Partial<Record<CategoryId, number>> = {};
    for (const f of all ?? []) c[f.category] = (c[f.category] ?? 0) + 1;
    return c;
  }, [all]);

  if (loading) return <Loading />;

  const go = (d: number) => {
    setFlipped(false);
    setI((n) => (n + d + deck.length) % deck.length);
  };

  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <CategoryPicker value={cat} onChange={(v) => { setCat(v); setI(0); setFlipped(false); }} counts={counts} mixedLabel="All categories" />
      <div className="mt-6">
        {deck.length ? (
          <>
            <Flashcard card={deck[i % deck.length]} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
            <div className="mt-4 flex items-center justify-between">
              <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full bg-white shadow-sm ring-1 ring-slate-200" aria-label="Previous card"><Icon name="left" /></button>
              <span className="text-slate-600">{(i % deck.length) + 1} / {deck.length}</span>
              <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center rounded-full bg-white shadow-sm ring-1 ring-slate-200" aria-label="Next card"><Icon name="right" /></button>
            </div>
          </>
        ) : (
          <EmptyState title="No flashcards here yet" />
        )}
      </div>
      <div className="mt-6"><ComingSoon><p>Rate each card Again / Hard / Good / Easy (or swipe) to schedule it with spaced repetition.</p></ComingSoon></div>
    </div>
  );
}
