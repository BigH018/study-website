import { useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { addReport } from '../lib/progressOps';
import type { ReportItemType } from '../types';
import Modal from './Modal';

/** "Report this item" — saves { itemId, note } to progress.reports (exportable from Settings). */
export default function ReportButton({ itemId, itemType }: { itemId: string; itemType: ReportItemType }) {
  const { progress, update } = useProgress();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const already = progress.reports.some((r) => r.itemId === itemId && !r.resolved);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="min-h-10 rounded-lg px-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300">
        {already ? 'Reported ✓' : 'Report'}
      </button>
      <Modal open={open} title="Report a problem" onClose={() => setOpen(false)}>
        <p className="mb-2 text-sm text-slate-600 dark:text-slate-300">Item <code className="rounded bg-slate-100 dark:bg-slate-800 px-1">{itemId}</code>. What looks wrong? (optional)</p>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4}
          placeholder="e.g. I think option C is also correct because…"
          className="w-full rounded-xl border border-slate-300 dark:border-slate-600 p-3 text-[16px]" />
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-xl px-4 font-medium text-slate-600 dark:text-slate-300">Cancel</button>
          <button type="button" onClick={() => { update((p) => addReport(p, { itemId, itemType, note: note.trim() })); setNote(''); setOpen(false); }}
            className="min-h-11 rounded-xl bg-brand-700 px-4 font-semibold text-white">Save report</button>
        </div>
      </Modal>
    </>
  );
}
