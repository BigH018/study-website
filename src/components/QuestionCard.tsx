import type { ReactNode } from 'react';
import { CATEGORY_BY_ID } from '../config';
import { ecoLabel } from '../eco';
import type { CaseQuestion, CategoryId, OptionIndex } from '../types';
import CategoryChip from './CategoryChip';
import Icon from './Icon';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  question: CaseQuestion & { category?: CategoryId; subtopic?: string; reference?: string; id?: string };
  /** Display order: order[displayPos] = original option index. Stored answers always use original indexes. */
  order?: number[];
  selected: OptionIndex | null;
  revealed: boolean;
  onSelect?: (original: OptionIndex) => void;
  /** Highlight the correct answer before reveal (Explain It mode). */
  showKey?: boolean;
  footer?: ReactNode;
}

export default function QuestionCard({ question: q, order = [0, 1, 2, 3], selected, revealed, onSelect, showKey = false, footer }: Props) {
  const color = q.category ? CATEGORY_BY_ID[q.category].color : undefined;
  return (
    <article className="rounded-2xl border-t-[6px] border-slate-300 bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6"
      style={color ? { borderTopColor: color } : undefined}>
      {q.category && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <CategoryChip cat={q.category} />
          {q.subtopic && <span className="text-xs text-slate-500">{q.subtopic} · {ecoLabel(q.subtopic)}</span>}
        </div>
      )}
      <p className="text-[17px] leading-relaxed font-medium text-slate-900">{q.stem}</p>

      <ol className="mt-4 space-y-2.5">
        {order.map((orig, pos) => {
          const i = orig as OptionIndex;
          const isKey = i === q.answer;
          const isChosen = i === selected;
          let tone = 'border-slate-200 bg-white hover:border-slate-300';
          if (revealed) {
            if (isKey) tone = 'border-green-600 bg-green-50';
            else if (isChosen) tone = 'border-red-500 bg-red-50';
            else tone = 'border-slate-200 bg-white opacity-90';
          } else if (showKey && isKey) tone = 'border-green-600 bg-green-50';
          else if (isChosen) tone = 'border-brand-700 bg-brand-50 ring-1 ring-brand-700';
          return (
            <li key={i}>
              <button type="button" disabled={revealed || !onSelect} onClick={() => onSelect?.(i)}
                aria-pressed={isChosen}
                className={`flex min-h-12 w-full items-start gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-[16px] transition-colors disabled:cursor-default ${tone}`}>
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  (revealed || showKey) && isKey ? 'bg-green-600 text-white' : revealed && isChosen ? 'bg-red-500 text-white' : isChosen ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {(revealed || showKey) && isKey ? <Icon name="check" className="size-4" /> : revealed && isChosen ? <Icon name="x" className="size-4" /> : LETTERS[pos]}
                </span>
                <span className="flex-1 pt-0.5">
                  {q.options[i]}
                  {revealed && (
                    <span className={`mt-1.5 block text-[14px] leading-snug ${isKey ? 'text-green-800' : 'text-slate-600'}`}>
                      {q.optionRationales[i]}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {revealed && (
        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-[15px] leading-relaxed">
          <p className={`mb-1 font-semibold ${selected === q.answer ? 'text-green-700' : selected == null ? 'text-slate-800' : 'text-red-600'}`}>
            {selected == null ? 'Explanation' : selected === q.answer ? 'Correct' : `Not quite — the answer is ${LETTERS[order.indexOf(q.answer)]}`}
          </p>
          <p className="text-slate-700">{q.explanation}</p>
          {q.reference && <p className="mt-2 text-xs text-slate-500">Reference: {q.reference}</p>}
        </div>
      )}
      {footer && <div className="mt-4">{footer}</div>}
    </article>
  );
}
