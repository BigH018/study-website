import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import Chips from '../components/Chips';
import ContinueBanner from '../components/ContinueBanner';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import StudyRunner from '../components/StudyRunner';
import { useAllContent } from '../hooks/useContent';
import { useProgress } from '../hooks/useProgress';
import { todayISO } from '../lib/dates';
import { compareDue, isDue } from '../lib/leitner';
import { endSession, startSession } from '../lib/progressOps';
import { shuffle } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { CategoryId } from '../types';

type Filter = 'all' | 'due' | 'new';

export default function Flashcards() {
  const mode = MODE_BY_PATH['/flashcards'];
  const [params] = useSearchParams();
  const { progress, update } = useProgress();
  const { data, loading } = useAllContent();
  const [cat, setCat] = useState<CategoryChoice>('mixed');
  const [filter, setFilter] = useState<Filter>('all');
  const [running, setRunning] = useState(() => params.get('resume') === '1');
  const session = progress.sessions.flashcards;
  const today = todayISO();

  const deck = useMemo(() => {
    const cards = (data?.cards ?? []).filter((c) => cat === 'mixed' || c.category === cat);
    if (filter === 'due') return cards.filter((c) => isDue(progress.flashcards[c.id], today)).sort((a, b) => compareDue(progress.flashcards[a.id], progress.flashcards[b.id]));
    if (filter === 'new') return shuffle(cards.filter((c) => !progress.flashcards[c.id]));
    // All: unseen first, then due, then the rest
    const rank = (id: string) => (!progress.flashcards[id] ? 0 : isDue(progress.flashcards[id], today) ? 1 : 2);
    return shuffle(cards).sort((a, b) => rank(a.id) - rank(b.id));
  }, [data, cat, filter, progress.flashcards, today]);

  const counts = useMemo(() => {
    const c: Partial<Record<CategoryId, number>> = {};
    for (const f of data?.cards ?? []) c[f.category] = (c[f.category] ?? 0) + 1;
    return c;
  }, [data]);

  if (loading || !data) return <Loading />;

  if (running && session) {
    return <StudyRunner sessionKey="flashcards" mode="practice" requeueWrong questions={data.qMap} cards={data.fMap}
      onExit={() => setRunning(false)} onFinish={() => setRunning(false)} />;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb} Swipe right for Good, left for Again.</PageHeader>
      {session && (
        <ContinueBanner label="Unfinished flashcard deck" pos={session.index} total={session.itemIds.length}
          onContinue={() => setRunning(true)} onDiscard={() => update((p) => endSession(p, 'flashcards'))} />
      )}
      <CategoryPicker value={cat} onChange={setCat} counts={counts} mixedLabel="All categories" />
      <h2 className="mt-5 mb-2 font-semibold">Cards</h2>
      <Chips label="Card filter" value={filter} onChange={(v) => setFilter(v as Filter)}
        options={[{ id: 'all', label: 'All' }, { id: 'due', label: 'Due' }, { id: 'new', label: 'New' }]} />
      <button type="button" disabled={!deck.length}
        onClick={() => { update((p) => startSession(p, 'flashcards', deck.map((c) => `f:${c.id}`))); setRunning(true); }}
        className="mt-6 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
        Study {deck.length} card{deck.length === 1 ? '' : 's'}
      </button>
    </div>
  );
}
