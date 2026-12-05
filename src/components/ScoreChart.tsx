import { PASS_MARK, SCORED_QUESTIONS } from '../config';
import type { MockResult } from '../types';

/** Mock scores over time (scaled to /150) with the pass line. Hand-rolled SVG. */
export default function ScoreChart({ mocks }: { mocks: MockResult[] }) {
  const W = 320, H = 160, L = 30, R = 10, T = 10, B = 24;
  const pts = mocks.map((m, i) => ({
    x: mocks.length === 1 ? (L + W - R) / 2 : L + (i / (mocks.length - 1)) * (W - L - R),
    y: T + (1 - m.correct / m.total) * (H - T - B),
    v: Math.round((m.correct / m.total) * SCORED_QUESTIONS),
    pass: m.correct >= m.passMark,
    d: new Date(m.finishedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  }));
  const yOf = (v: number) => T + (1 - v / SCORED_QUESTIONS) * (H - T - B);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Mock scores: ${pts.map((p) => p.v).join(', ')} out of ${SCORED_QUESTIONS}`}>
      {[0, 50, 100, 150].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={yOf(v)} y2={yOf(v)} className="stroke-slate-200 dark:stroke-slate-700" />
          <text x={L - 6} y={yOf(v) + 4} textAnchor="end" fontSize="10" className="fill-slate-500 dark:fill-slate-400">{v}</text>
        </g>
      ))}
      <line x1={L} x2={W - R} y1={yOf(PASS_MARK)} y2={yOf(PASS_MARK)} className="stroke-slate-900 dark:stroke-slate-200" strokeDasharray="4 3" />
      <text x={W - R} y={yOf(PASS_MARK) - 4} textAnchor="end" fontSize="10" className="fill-slate-900 dark:fill-slate-200">pass {PASS_MARK}</text>
      {pts.length > 1 && <polyline points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" className="stroke-brand-700 dark:stroke-brand-400" strokeWidth="2.5" />}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4.5" fill={p.pass ? '#16a34a' : '#dc2626'} className="stroke-white dark:stroke-slate-900" strokeWidth="1.5" />
          <text x={p.x} y={H - 8} textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">{p.d}</text>
        </g>
      ))}
    </svg>
  );
}
