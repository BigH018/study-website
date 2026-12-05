// Question display. Wide containers (≥ @4xl: iPad landscape, desktop) use two columns:
// question + options on the left, side panel (confidence / explanation / rationales / actions) on the right.
// Narrower containers (iPad portrait) stack the same pieces, with each rationale under its option.
import type { ReactNode } from 'react';
import { CATEGORY_BY_ID } from '../config';
import { ecoLabel } from '../eco';
import { isUnreviewed } from '../lib/content';
import type { CaseQuestion, CategoryId, OptionIndex } from '../types';
import CategoryChip from './CategoryChip';
import Icon from './Icon';
import UnreviewedBadge from './UnreviewedBadge';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  question: CaseQuestion & { category?: CategoryId; subtopic?: string; reference?: string; id?: string; reviewed?: string };
  /** Display order: order[displayPos] = original option index. Stored answers always use original indexes. */
  order?: number[];
  selected: OptionIndex | null;
  revealed: boolean;
  onSelect?: (original: OptionIndex) => void;
  /** Highlight the correct answer before reveal (Explain It mode). */
  showKey?: boolean;
  /** Actions (confidence picker, Next, flag…). Rendered in the side panel when wide, below when narrow. */
  footer?: ReactNode;
  /** Shown above the footer in the side panel (e.g. keyboard hints). */
  hint?: ReactNode;
}

export default function QuestionCard({ question: q, order = [0, 1, 2, 3], selected, revealed, onSelect, showKey = false, footer, hint }: Props) {
  const color = q.category ? CATEGORY_BY_ID[q.category].color : undefined;
  const keyPos = order.indexOf(q.answer);

  const explanation = revealed && (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-[16px] leading-relaxed">
      <p className={`mb-1 font-semibold ${selected === q.answer ? 'text-green-700 dark:text-green-400' : selected == null ? 'text-slate-800 dark:text-slate-200' : 'text-red-600 dark:text-red-400'}`}>
        {selected == null ? 'Explanation' : selected === q.answer ? 'Correct' : `Not quite. The answer is ${LETTERS[keyPos]}`}
      </p>
      <p className="text-slate-700 dark:text-slate-300">{q.explanation}</p>
      {/* Wide layout: rationales live here instead of under each option. */}
      <ul className="mt-3 hidden space-y-2 @4xl:block">
        {order.map((orig, pos) => (
          <li key={orig} className="flex gap-2 text-[15px]">
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${orig === q.answer ? 'bg-green-600 text-white' : orig === selected ? 'bg-red-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>{LETTERS[pos]}</span>
            <span className={orig === q.answer ? 'text-green-800 dark:text-green-300' : 'text-slate-600 dark:text-slate-300'}>{q.optionRationales[orig]}</span>
          </li>
        ))}
      </ul>
      {q.reference && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Reference: {q.reference}</p>}
    </div>
  );

  return (
    <div className="@container">
      <article className="rounded-2xl border-t-[6px] border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 @4xl:grid @4xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @4xl:gap-8 @4xl:p-7"
        style={color ? { borderTopColor: color } : undefined}>
        <div>
          {(q.category || isUnreviewed(q)) && (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {q.category && <CategoryChip cat={q.category} />}
              {q.subtopic && <span className="text-xs text-slate-500 dark:text-slate-400">{q.subtopic} · {ecoLabel(q.subtopic)}</span>}
              {isUnreviewed(q) && <UnreviewedBadge />}
            </div>
          )}
          <p className="text-lg leading-relaxed font-medium text-slate-900 dark:text-slate-100">{q.stem}</p>

          <ol className="mt-5 space-y-3">
            {order.map((orig, pos) => {
              const i = orig as OptionIndex;
              const isKey = i === q.answer;
              const isChosen = i === selected;
              let tone = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
              if (revealed) {
                if (isKey) tone = 'border-green-600 dark:border-green-500 bg-green-50 dark:bg-green-950/40';
                else if (isChosen) tone = 'border-red-500 bg-red-50 dark:bg-red-950/40';
              } else if (showKey && isKey) tone = 'border-green-600 dark:border-green-500 bg-green-50 dark:bg-green-950/40';
              else if (isChosen) tone = 'border-brand-700 dark:border-brand-400 bg-brand-50 dark:bg-brand-950/50 ring-1 ring-brand-700 dark:ring-brand-400';
              else if (onSelect) tone += ' pointer-fine:hover:border-slate-400 dark:pointer-fine:hover:border-slate-500';
              return (
                <li key={i}>
                  <button type="button" disabled={revealed || !onSelect} onClick={() => onSelect?.(i)} aria-pressed={isChosen}
                    className={`flex min-h-14 w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-[17px] transition-colors disabled:cursor-default ${tone}`}>
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                      (revealed || showKey) && isKey ? 'bg-green-600 text-white' : revealed && isChosen ? 'bg-red-500 text-white' : isChosen ? 'bg-brand-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                      {(revealed || showKey) && isKey ? <Icon name="check" className="size-4" /> : revealed && isChosen ? <Icon name="x" className="size-4" /> : LETTERS[pos]}
                    </span>
                    <span className="flex-1 pt-1">
                      {q.options[i]}
                      {revealed && (
                        <span className={`mt-1.5 block text-[15px] leading-snug @4xl:hidden ${isKey ? 'text-green-800 dark:text-green-300' : 'text-slate-600 dark:text-slate-300'}`}>
                          {q.optionRationales[i]}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="mt-5 space-y-4 @4xl:mt-0 @4xl:border-l @4xl:border-slate-100 dark:@4xl:border-slate-800 @4xl:pl-8">
          {explanation}
          {hint}
          {footer}
        </aside>
      </article>
    </div>
  );
}
