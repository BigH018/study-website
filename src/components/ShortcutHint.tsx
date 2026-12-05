// Keyboard hints, shown only on fine-pointer devices (desktop); hidden on the iPad's touch screen.
export default function ShortcutHint({ items }: { items: [string, string][] }) {
  return (
    <p className="hidden flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pointer-fine:flex" aria-hidden>
      {items.map(([k, label]) => (
        <span key={k + label} className="whitespace-nowrap">
          <kbd className="rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/60 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-300">{k}</kbd> {label}
        </span>
      ))}
    </p>
  );
}
