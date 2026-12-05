export default function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-slate-500 dark:text-slate-400" role="status">
      <span className="size-5 animate-spin rounded-full border-2 border-slate-300 dark:border-slate-600 border-t-brand-600" />
      {label}
    </div>
  );
}
