// Runs a resumable session of mixed items ('q:<id>' questions, 'f:<id>' flashcards).
// Used by Practice, Smart Review and Today's Plan. Every answer is saved immediately together with the
// session position, so closing the tab never loses work (CLAUDE.md §6.1, §6.2, §6.11).
import { useMemo, useState } from 'react';
import { answerKeys, useHotkeys } from '../hooks/useHotkeys';
import { useProgress } from '../hooks/useProgress';
import { endSession, gotoIndex, rateFlashcard, recordQuestionAttempt, requeue, setSessionAnswer, toggleFlag } from '../lib/progressOps';
import { hashString, permutation, seededRng } from '../lib/shuffle';
import type { AttemptMode, Confidence, FlashRating, Flashcard as FlashcardT, OptionIndex, Question, SessionKey } from '../types';
import ConfidencePicker from './ConfidencePicker';
import EmptyState from './EmptyState';
import FlagButton from './FlagButton';
import Flashcard from './Flashcard';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import RatingButtons from './RatingButtons';
import ReportButton from './ReportButton';
import ShortcutHint from './ShortcutHint';

export interface RunnerBlock {
  label: string;
  start: number;
  end: number; // exclusive
}

interface Props {
  sessionKey: SessionKey;
  mode: AttemptMode;
  questions: Map<string, Question>;
  cards: Map<string, FlashcardT>;
  requeueWrong?: boolean;
  onExit: () => void; // leave; session is kept for later
  onFinish: () => void; // after the summary
}

export default function StudyRunner({ sessionKey, mode, questions, cards, requeueWrong = false, onExit, onFinish }: Props) {
  const { progress, update } = useProgress();
  const s = progress.sessions[sessionKey];
  if (!s) return null;

  const total = s.itemIds.length;
  const pos = s.index;
  const blocks = (s.config?.blocks as RunnerBlock[] | undefined) ?? [];
  const block = blocks.find((b) => pos >= b.start && pos < b.end);

  if (pos >= total) {
    const ans = Object.entries(s.answers);
    const qAns = ans.filter(([i]) => s.itemIds[+i]?.startsWith('q:'));
    const fAns = ans.filter(([i]) => s.itemIds[+i]?.startsWith('f:'));
    const correct = qAns.filter(([, a]) => a.correct).length;
    const guessedRight = qAns.filter(([, a]) => a.correct && a.confidence === 'guess').length;
    const again = fAns.filter(([, a]) => a.rating === 'again').length;
    return (
      <EmptyState title="Session complete 🎉">
        {qAns.length > 0 && <p className="text-lg">Questions: <strong>{correct} / {qAns.length}</strong> correct ({Math.round((correct / qAns.length) * 100)}%)</p>}
        {guessedRight > 0 && <p className="text-sm">{guessedRight} correct guess{guessedRight > 1 ? 'es' : ''} will come back soon. They don’t count as mastered.</p>}
        {fAns.length > 0 && <p>Flashcards reviewed: <strong>{fAns.length}</strong>{again ? ` (${again} to see again)` : ''}</p>}
        <button type="button" onClick={() => { update((p) => endSession(p, sessionKey)); onFinish(); }}
          className="mt-4 min-h-12 rounded-xl bg-brand-700 px-6 font-semibold text-white">Done</button>
      </EmptyState>
    );
  }

  const ref = s.itemIds[pos];
  const next = () => update((p) => gotoIndex(p, sessionKey, pos + 1));

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <button type="button" onClick={onExit} className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" title="Your place is saved">
          Save &amp; exit
        </button>
        <ProgressBar value={pos / total} label="Session progress" />
        <span className="shrink-0 text-sm font-medium text-slate-600 dark:text-slate-300">{pos + 1} / {total}</span>
      </div>
      {block && <p className="mb-2 text-xs font-semibold tracking-wide text-brand-700 dark:text-brand-300 uppercase">{block.label}</p>}
      {ref.startsWith('f:') ? (
        <CardItem key={`${pos}-${ref}`} card={cards.get(ref.slice(2))} onRate={(r) => update((p) => {
          rateFlashcard(p, ref.slice(2), r);
          setSessionAnswer(p, sessionKey, pos, { rating: r });
          if (r === 'again' && requeueWrong) requeue(p, sessionKey, ref);
          gotoIndex(p, sessionKey, pos + 1);
        })} onSkip={next} />
      ) : (
        <QuestionItem key={`${pos}-${ref}`} q={questions.get(ref.replace(/^q:/, ''))}
          seed={hashString(`${s.startedAt}:${pos}`)}
          saved={s.answers[String(pos)]}
          onSubmit={(q, chosen, conf) => update((p) => {
            const correct = chosen === q.answer;
            recordQuestionAttempt(p, q.id, chosen, correct, conf, mode);
            setSessionAnswer(p, sessionKey, pos, { chosen, confidence: conf, correct });
            if (!correct && requeueWrong) requeue(p, sessionKey, ref);
          })}
          onNext={next} isLast={pos + 1 === total} />
      )}
    </div>
  );
}

function QuestionItem({ q, seed, saved, onSubmit, onNext, isLast }: {
  q: Question | undefined;
  seed: number;
  saved: { chosen?: OptionIndex } | undefined;
  onSubmit: (q: Question, chosen: OptionIndex, c: Confidence) => void;
  onNext: () => void;
  isLast: boolean;
}) {
  const [selected, setSelected] = useState<OptionIndex | null>(saved?.chosen ?? null);
  const order = useMemo(() => permutation(4, seededRng(seed)), [seed]);
  const { update } = useProgress();
  const revealed = saved?.chosen != null;
  const submit = (c: Confidence) => q && selected != null && !revealed && onSubmit(q, selected, c);
  useHotkeys({
    ...(revealed ? {} : answerKeys((pos) => setSelected(order[pos] as OptionIndex))),
    s: () => submit('sure'),
    u: () => submit('unsure'),
    g: () => submit('guess'),
    enter: () => revealed && onNext(),
    f: () => q && update((p) => toggleFlag(p, q.id)),
  }, !!q);
  if (!q) return <Missing onNext={onNext} />;
  return (
    <QuestionCard question={q} order={order} selected={revealed ? saved!.chosen! : selected} revealed={revealed}
      onSelect={setSelected}
      hint={<ShortcutHint items={revealed ? [['Enter', 'next'], ['F', 'flag']] : [['1–4', 'or A–D answer'], ['S', 'sure'], ['U', 'unsure'], ['G', 'guess']]} />}
      footer={
        revealed ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <FlagButton qid={q.id} />
              <ReportButton itemId={q.id} itemType="question" />
            </div>
            <button type="button" onClick={onNext} className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white hover:bg-brand-800">
              {isLast ? 'See results' : 'Next'}
            </button>
          </div>
        ) : selected != null ? (
          <ConfidencePicker onPick={(c) => onSubmit(q, selected, c)} />
        ) : (
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">Choose an answer</p>
        )
      } />
  );
}

function CardItem({ card, onRate, onSkip }: { card: FlashcardT | undefined; onRate: (r: FlashRating) => void; onSkip: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const rate = (r: FlashRating) => flipped && onRate(r);
  useHotkeys({
    space: () => setFlipped((f) => !f),
    enter: () => setFlipped(true),
    '1': () => rate('again'),
    '2': () => rate('hard'),
    '3': () => rate('good'),
    '4': () => rate('easy'),
  }, !!card);
  if (!card) return <Missing onNext={onSkip} />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Flashcard card={card} flipped={flipped} onFlip={() => setFlipped((f) => !f)} onSwipe={(d) => onRate(d === 'right' ? 'good' : 'again')} />
      <ShortcutHint items={flipped ? [['1', 'again'], ['2', 'hard'], ['3', 'good'], ['4', 'easy'], ['Space', 'flip']] : [['Space', 'flip']]} />
      {flipped ? <RatingButtons onRate={onRate} /> : (
        <button type="button" onClick={() => setFlipped(true)} className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white">Show answer</button>
      )}
      <div className="flex justify-end"><ReportButton itemId={card.id} itemType="flashcard" /></div>
    </div>
  );
}

function Missing({ onNext }: { onNext: () => void }) {
  return (
    <EmptyState title="This item was removed from the bank">
      <button type="button" onClick={onNext} className="mt-3 min-h-11 rounded-xl bg-brand-700 px-5 font-semibold text-white">Skip</button>
    </EmptyState>
  );
}
