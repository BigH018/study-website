/** Single-choice pill buttons with large tap targets. */
export default function Chips({ options, value, onChange, label }: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  label?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} onClick={() => onChange(o.id)}
          className={`min-h-11 min-w-14 rounded-xl border px-4 font-semibold ${value === o.id ? 'border-brand-700 bg-brand-50 text-brand-800 ring-1 ring-brand-700' : 'border-slate-200 bg-white text-slate-700'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
