import { useState } from 'react';
import ComingSoon from '../components/ComingSoon';
import PageHeader from '../components/PageHeader';
import { EXAM_DATE, effectiveMockTimer, MOCK_TIMER_LABELS } from '../config';
import { useProgress } from '../hooks/useProgress';
import { formatLongDate, isValidISODate } from '../lib/dates';
import type { MockTimerMode } from '../types';

export default function Settings() {
  const { progress, updateSettings, examDate } = useProgress();
  const [dateInput, setDateInput] = useState(examDate);
  const overridden = !!progress.settings.examDate;
  const timer = effectiveMockTimer(progress.settings);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" />

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">Exam date</h2>
        <p className="mt-1 text-slate-600">
          The countdown and daily plan use <strong>{formatLongDate(examDate)}</strong>
          {overridden ? ' (your date).' : ' (default).'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <input type="date" value={dateInput} onChange={(e) => setDateInput(e.target.value)} aria-label="Exam date"
            className="min-h-11 rounded-xl border border-slate-300 px-3 text-[16px]" />
          <button type="button" disabled={!isValidISODate(dateInput) || dateInput === examDate}
            onClick={() => updateSettings({ examDate: dateInput === EXAM_DATE ? undefined : dateInput })}
            className="min-h-11 rounded-xl bg-brand-700 px-4 font-semibold text-white disabled:bg-slate-300">Save</button>
          {overridden && (
            <button type="button" onClick={() => { updateSettings({ examDate: undefined }); setDateInput(EXAM_DATE); }}
              className="min-h-11 rounded-xl border border-slate-300 px-4 font-medium text-slate-700">Use default ({EXAM_DATE})</button>
          )}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">Mock exam timer</h2>
        <div className="mt-3 space-y-2" role="radiogroup" aria-label="Mock exam timer">
          {(Object.keys(MOCK_TIMER_LABELS) as MockTimerMode[]).map((m) => (
            <label key={m} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 ${timer === m ? 'border-brand-700 bg-brand-50' : 'border-slate-200'}`}>
              <input type="radio" name="mockTimer" checked={timer === m} onChange={() => updateSettings({ mockTimer: m })} className="size-5 accent-brand-700" />
              <span className="font-medium">{MOCK_TIMER_LABELS[m]}</span>
              {m === 'real' && <span className="ml-auto text-xs text-slate-500">Same pace as the real exam</span>}
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">Your progress</h2>
        <div className="mt-3"><ComingSoon><p>Export progress to a file, import it on another device, reset progress, and export reported questions.</p></ComingSoon></div>
      </section>
    </div>
  );
}
