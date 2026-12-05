// Match & Sort board (CLAUDE.md §6.8). One engine for both kinds:
//   match → each left item is a target that holds 1 piece (the right-hand text)
//   sort  → each bucket is a target that holds any number of pieces
// Pieces can be dragged (dnd-kit: pointer + keyboard) OR tapped then placed by tapping a target.
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { shuffle } from '../lib/shuffle';
import type { MatchSet } from '../types';
import Icon from './Icon';

interface Target { id: string; label: string; capacity: number | null }
interface Piece { id: string; label: string; correct: string }

const BUCKET_COLORS = ['#0f766e', '#4f46e5', '#d97706', '#be185d'];
const POOL = '__pool__';

function build(set: MatchSet): { targets: Target[]; pieces: Piece[] } {
  if (set.kind === 'match') {
    return {
      targets: set.pairs.map((p) => ({ id: p.id, label: p.left, capacity: 1 })),
      pieces: shuffle(set.pairs.map((p) => ({ id: `piece-${p.id}`, label: p.right, correct: p.id }))),
    };
  }
  return {
    targets: set.buckets.map((b) => ({ id: b.id, label: b.label, capacity: null })),
    pieces: shuffle(set.items.map((i) => ({ id: i.id, label: i.label, correct: i.bucket }))),
  };
}

interface Props {
  set: MatchSet;
  onFirstCheck: (scorePct: number, timeSec: number) => void;
}

export default function MatchGame({ set, onFirstCheck }: Props) {
  const { targets, pieces } = useMemo(() => build(set), [set]);
  const [place, setPlace] = useState<Record<string, string | null>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }), // small moves stay taps
    useSensor(KeyboardSensor),
  );

  const targetOf = (pid: string) => place[pid] ?? null;
  const inTarget = (tid: string) => pieces.filter((p) => targetOf(p.id) === tid);
  const pool = pieces.filter((p) => !targetOf(p.id));
  const allPlaced = pool.length === 0;
  const color = (tid: string) => (set.kind === 'sort' ? BUCKET_COLORS[targets.findIndex((t) => t.id === tid) % BUCKET_COLORS.length] : '#0f766e');

  const move = (pid: string, tid: string | null) => {
    if (checked) return;
    setPlace((prev) => {
      const next = { ...prev, [pid]: tid };
      const t = targets.find((x) => x.id === tid);
      if (t?.capacity === 1) for (const p of pieces) if (p.id !== pid && next[p.id] === tid) next[p.id] = null; // bump occupant
      return next;
    });
    setSelected(null);
  };

  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over) return;
    move(String(e.active.id), e.over.id === POOL ? null : String(e.over.id));
  };

  const check = () => {
    setChecked(true);
    const right = pieces.filter((p) => targetOf(p.id) === p.correct).length;
    if (firstScore == null) {
      const pct = Math.round((right / pieces.length) * 100);
      setFirstScore(pct);
      onFirstCheck(pct, Math.round((Date.now() - started.current) / 1000));
    }
  };
  const retry = () => {
    setPlace((prev) => {
      const next = { ...prev };
      for (const p of pieces) if (next[p.id] !== p.correct) next[p.id] = null;
      return next;
    });
    setChecked(false);
  };
  const reset = () => {
    setPlace({});
    setChecked(false);
    setFirstScore(null);
    started.current = Date.now();
  };

  const right = pieces.filter((p) => targetOf(p.id) === p.correct).length;
  const chip = (p: Piece) => (
    <PieceChip key={p.id} piece={p} selected={selected === p.id} disabled={checked}
      status={checked ? (targetOf(p.id) === p.correct ? 'right' : 'wrong') : undefined}
      onTap={() => {
        if (checked) return;
        // Tapping a card that's already in a bucket while another card is selected = "put it here too".
        const there = targetOf(p.id);
        if (selected && selected !== p.id && there) move(selected, there);
        else setSelected((s) => (s === p.id ? null : p.id));
      }} />
  );

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="space-y-4 @4xl:grid @4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @4xl:items-start @4xl:gap-6 @4xl:space-y-0">
        <div className="space-y-2 @4xl:sticky @4xl:top-20">
        <Drop id={POOL} className="min-h-16 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/60 p-3"
          onTap={() => selected && targetOf(selected) && move(selected, null)}>
          {pool.length ? <div className="flex flex-wrap gap-2">{pool.map(chip)}</div>
            : <p className="py-2 text-center text-sm text-slate-500 dark:text-slate-400">{checked ? '' : 'All placed. Check your answers below.'}</p>}
        </Drop>
        <p className="text-center text-xs text-slate-500 dark:text-slate-400">Drag a card onto its match (mouse, finger or Pencil), or tap a card then tap where it goes.</p>
        </div>
        <div className="space-y-4">

        <div className={set.kind === 'sort' ? 'grid gap-3 sm:grid-cols-2' : 'space-y-2'}>
          {targets.map((t) => (
            <Drop key={t.id} id={t.id} onTap={() => selected && move(selected, t.id)}
              className={`rounded-2xl border-2 bg-white dark:bg-slate-900 p-3 transition-colors ${selected ? 'border-brand-600 dark:border-brand-400 bg-brand-50/40 dark:bg-brand-950/30' : 'border-slate-200 dark:border-slate-700'}`}
              style={{ borderLeft: `6px solid ${color(t.id)}` }}>
              <p className="mb-2 font-semibold" style={{ color: set.kind === 'sort' ? color(t.id) : undefined }}>{t.label}</p>
              <div className={`flex flex-wrap content-start gap-2 ${set.kind === 'sort' ? 'min-h-28' : 'min-h-12'}`}>
                {inTarget(t.id).map(chip)}
                {!inTarget(t.id).length && <span className="self-center text-sm text-slate-400 dark:text-slate-500">{set.kind === 'match' ? 'Drop the match here' : 'Drop items here'}</span>}
              </div>
            </Drop>
          ))}
        </div>

        {checked ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 text-center ring-1 ring-slate-200 dark:ring-slate-700">
            <p className="text-lg font-semibold">{right} / {pieces.length} correct{firstScore != null && firstScore !== Math.round((right / pieces.length) * 100) ? ` (first try ${firstScore}%)` : ''}</p>
            <div className="mt-3 flex gap-2">
              {right < pieces.length && <button type="button" onClick={retry} className="min-h-12 flex-1 rounded-xl bg-brand-700 font-semibold text-white">Fix the wrong ones</button>}
              <button type="button" onClick={reset} className="min-h-12 flex-1 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-semibold text-slate-700 dark:text-slate-300">Play again</button>
            </div>
          </div>
        ) : (
          <button type="button" disabled={!allPlaced} onClick={check}
            className="min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
            {allPlaced ? 'Check' : `Place ${pool.length} more`}
          </button>
        )}
        </div>
      </div>
    </DndContext>
  );
}

function Drop({ id, children, className, style, onTap }: { id: string; children: ReactNode; className?: string; style?: CSSProperties; onTap: () => void }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} onClick={onTap} className={`${className} ${isOver ? 'ring-2 ring-brand-600 dark:ring-brand-400' : ''}`} style={style}>
      {children}
    </div>
  );
}

function PieceChip({ piece, selected, status, disabled, onTap }: {
  piece: Piece; selected: boolean; status?: 'right' | 'wrong'; disabled: boolean; onTap: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: piece.id, disabled });
  const tone = status === 'right' ? 'border-green-600 dark:border-green-500 bg-green-50 dark:bg-green-950/40 text-green-900 dark:text-green-200'
    : status === 'wrong' ? 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300'
    : selected ? 'border-brand-700 dark:border-brand-400 bg-brand-700 text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
  return (
    <button ref={setNodeRef} type="button" {...attributes} {...listeners}
      onClick={(e) => { e.stopPropagation(); onTap(); }}
      style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined, zIndex: isDragging ? 30 : undefined }}
      className={`flex min-h-11 max-w-full touch-none items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-left text-[15px] font-medium shadow-sm ${tone} ${isDragging ? 'opacity-90 shadow-lg' : ''}`}>
      {status === 'right' && <Icon name="check" className="size-4 shrink-0" />}
      {status === 'wrong' && <Icon name="x" className="size-4 shrink-0" />}
      {piece.label}
    </button>
  );
}
