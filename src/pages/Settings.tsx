import { useRef, useState } from 'react';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import Chips from '../components/Chips';
import SyncCard from '../components/SyncCard';
import { EXAM_DATE, effectiveMockTimer, MOCK_TIMER_LABELS, PLAN } from '../config';
import { useProgress } from '../hooks/useProgress';
import { useSync } from '../hooks/useSync';
import { useTheme } from '../hooks/useTheme';
import type { ThemePref } from '../lib/theme';
import { formatLongDate, isValidISODate, todayISO } from '../lib/dates';
import { emptyProgress, exportProgress, parseImport, summarize, type ImportSummary } from '../lib/storage';
import type { MockTimerMode, Progress } from '../types';

function download(filename: string, text: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const card = 'rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700';
const btn = 'min-h-11 rounded-xl px-4 font-semibold';

export default function Settings() {
  const { progress, update, updateSettings, replace, examDate } = useProgress();
  const { user, status: syncStatus } = useSync();
  const theme = useTheme();
  const syncing = !!user && syncStatus !== 'signed-out' && syncStatus !== 'unavailable';
  const [dateInput, setDateInput] = useState(examDate);
  const [pendingImport, setPendingImport] = useState<{ progress: Progress; summary: ImportSummary } | null>(null);
  const [importError, setImportError] = useState('');
  const [resetOpen, setResetOpen] = useState(false);
  const [resetText, setResetText] = useState('');
  const [flash, setFlash] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  const overridden = !!progress.settings.examDate;
  const timer = effectiveMockTimer(progress.settings);
  const mine = summarize(progress);
  const openReports = progress.reports.filter((r) => !r.resolved);

  const say = (msg: string) => { setFlash(msg); setTimeout(() => setFlash(''), 3000); };

  const onFile = async (f: File | undefined) => {
    setImportError('');
    if (!f) return;
    const res = parseImport(await f.text());
    if (res.ok) setPendingImport({ progress: res.progress, summary: res.summary });
    else setImportError(res.error);
    if (fileInput.current) fileInput.current.value = '';
  };

  const reportsText = () =>
    progress.reports.map((r) => `${r.resolved ? '[resolved] ' : ''}${r.itemId} (${r.itemType}) – ${r.at.slice(0, 10)}${r.note ? `\n  ${r.note}` : ''}`).join('\n');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="Settings" />
      {flash && <p className="rounded-xl bg-green-50 dark:bg-green-950/40 px-4 py-2 font-medium text-green-800 dark:text-green-300" role="status">{flash}</p>}

      <section className={card}>
        <h2 className="text-lg font-semibold">Appearance</h2>
        <p className="mt-1 mb-3 text-slate-600 dark:text-slate-300">Dark mode is easier on the eyes at night. Saved on this device only.</p>
        <Chips label="Theme" value={theme.pref} onChange={(v) => theme.setPref(v as ThemePref)}
          options={[{ id: 'system', label: 'Match device' }, { id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }]} />
      </section>

      <section className={card}>
        <h2 className="text-lg font-semibold">Exam date</h2>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          The countdown and daily plan use <strong>{formatLongDate(examDate)}</strong>{overridden ? ' (your date).' : ' (default).'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <input type="date" value={dateInput} onChange={(e) => setDateInput(e.target.value)} aria-label="Exam date"
            className="min-h-11 rounded-xl border border-slate-300 dark:border-slate-600 px-3 text-[16px]" />
          <button type="button" disabled={!isValidISODate(dateInput) || dateInput === examDate}
            onClick={() => { updateSettings({ examDate: dateInput === EXAM_DATE ? undefined : dateInput }); say('Exam date saved'); }}
            className={`${btn} bg-brand-700 text-white disabled:bg-slate-300 dark:disabled:bg-slate-700`}>Save</button>
          {overridden && (
            <button type="button" onClick={() => { updateSettings({ examDate: undefined }); setDateInput(EXAM_DATE); }}
              className={`${btn} border border-slate-300 dark:border-slate-600 font-medium text-slate-700 dark:text-slate-300`}>Use default ({EXAM_DATE})</button>
          )}
        </div>
      </section>

      <section className={card}>
        <h2 className="text-lg font-semibold">Mock exam timer</h2>
        <div className="mt-3 space-y-2" role="radiogroup" aria-label="Mock exam timer">
          {(Object.keys(MOCK_TIMER_LABELS) as MockTimerMode[]).map((m) => (
            <label key={m} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 ${timer === m ? 'border-brand-700 dark:border-brand-400 bg-brand-50 dark:bg-brand-950/50' : 'border-slate-200 dark:border-slate-700'}`}>
              <input type="radio" name="mockTimer" checked={timer === m} onChange={() => updateSettings({ mockTimer: m })} className="size-5 accent-brand-700" />
              <span className="font-medium">{MOCK_TIMER_LABELS[m]}</span>
              {m === 'real' && <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">Same pace as the real exam</span>}
            </label>
          ))}
        </div>
      </section>

      <section className={card}>
        <h2 className="text-lg font-semibold">Daily plan</h2>
        <label className="mt-2 flex items-center justify-between gap-3">
          <span className="text-slate-700 dark:text-slate-300">Maximum new questions per day</span>
          <input type="number" inputMode="numeric" min={10} max={200} step={5}
            value={progress.settings.dailyNewCap ?? PLAN.NEW_CAP_DEFAULT}
            onChange={(e) => { const v = Number(e.target.value); if (v >= 10 && v <= 200) updateSettings({ dailyNewCap: v }); }}
            className="min-h-11 w-24 rounded-xl border border-slate-300 dark:border-slate-600 px-3 text-right text-[16px]" />
        </label>
      </section>

      <SyncCard />

      <section className={card}>
        <h2 className="text-lg font-semibold">Your progress</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {mine.questionsAttempted} questions tried · {mine.attempts} answers · {mine.flashcards} cards · {mine.mocks} mocks · {mine.studyDays} study days.{' '}
          {syncing
            ? 'Saved on this device and synced to your Google account. Export a file any time as an extra backup.'
            : 'Saved only on this device; export it to move it to another device or keep a backup.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => download(`cst-progress-${todayISO()}.json`, exportProgress(progress))}
            className={`${btn} bg-brand-700 text-white`}>Export progress</button>
          <button type="button" onClick={() => fileInput.current?.click()} className={`${btn} border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300`}>Import…</button>
          <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          <button type="button" onClick={() => { setResetText(''); setResetOpen(true); }} className={`${btn} ml-auto border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300`}>Reset…</button>
        </div>
        {importError && <p className="mt-2 text-sm text-red-600 dark:text-red-400" role="alert">{importError}</p>}
      </section>

      <section className={card}>
        <h2 className="text-lg font-semibold">Reported items <span className="font-normal text-slate-500 dark:text-slate-400">({openReports.length} open)</span></h2>
        {progress.reports.length === 0 ? (
          <p className="mt-1 text-slate-600 dark:text-slate-300">Nothing reported. Use “Report” on any question or card if something looks wrong.</p>
        ) : (
          <>
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {progress.reports.map((r, i) => (
                <li key={`${r.itemId}-${r.at}`} className="flex items-start gap-3 py-2">
                  <input type="checkbox" checked={!!r.resolved} aria-label={`Mark ${r.itemId} resolved`}
                    onChange={() => update((p) => { p.reports[i].resolved = !p.reports[i].resolved; })} className="mt-1 size-5 accent-brand-700" />
                  <div className={r.resolved ? 'text-slate-400 dark:text-slate-500 line-through' : ''}>
                    <p className="font-mono text-sm">{r.itemId}</p>
                    {r.note && <p className="text-sm">{r.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => download(`cst-reports-${todayISO()}.json`, JSON.stringify(progress.reports, null, 2))}
                className={`${btn} border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300`}>Download reports</button>
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(reportsText()); say('Reports copied'); } catch { download('cst-reports.txt', reportsText(), 'text/plain'); } }}
                className={`${btn} border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300`}>Copy as text</button>
            </div>
          </>
        )}
      </section>

      <Modal open={!!pendingImport} title="Replace progress with this file?" onClose={() => setPendingImport(null)}>
        {pendingImport && (
          <>
            <p className="text-slate-700 dark:text-slate-300">The file contains {pendingImport.summary.questionsAttempted} questions tried ({pendingImport.summary.attempts} answers), {pendingImport.summary.flashcards} cards, {pendingImport.summary.mocks} mock exams and {pendingImport.summary.studyDays} study days{pendingImport.summary.exportedAt ? `, exported ${new Date(pendingImport.summary.exportedAt).toLocaleString()}` : ''}.</p>
            <p className="mt-2 text-sm text-amber-800 dark:text-amber-300">This replaces everything currently on this device ({mine.attempts} answers){syncing ? ' and on your other synced devices' : ''}. Export first if you want a backup.</p>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setPendingImport(null)} className={`${btn} flex-1 border border-slate-300 dark:border-slate-600`}>Cancel</button>
              <button type="button" onClick={() => { replace(pendingImport.progress); setPendingImport(null); say('Progress imported'); }}
                className={`${btn} flex-1 bg-brand-700 text-white`}>Replace</button>
            </div>
          </>
        )}
      </Modal>

      <Modal open={resetOpen} title="Reset all progress?" onClose={() => setResetOpen(false)}>
        <p className="text-slate-700 dark:text-slate-300">This deletes every answer, card rating, mock result and report on this device{syncing ? ' and on your other synced devices' : ''}. It can’t be undone.</p>
        <label className="mt-3 block text-sm font-medium">Type RESET to confirm
          <input value={resetText} onChange={(e) => setResetText(e.target.value)} autoCapitalize="characters"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 dark:border-slate-600 px-3 text-[16px]" />
        </label>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setResetOpen(false)} className={`${btn} flex-1 border border-slate-300 dark:border-slate-600`}>Cancel</button>
          <button type="button" disabled={resetText.trim() !== 'RESET'}
            onClick={() => { replace({ ...emptyProgress(), settings: progress.settings }); setResetOpen(false); say('Progress reset'); }}
            className={`${btn} flex-1 bg-red-600 text-white disabled:bg-slate-300 dark:disabled:bg-slate-700`}>Reset</button>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Your settings (exam date, timer) are kept.</p>
      </Modal>
    </div>
  );
}
