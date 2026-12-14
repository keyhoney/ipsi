import type { ReactNode } from 'react';

type StatTone = 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky';

const toneClasses: Record<StatTone, string> = {
  indigo: 'text-indigo-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  rose: 'text-rose-600',
  sky: 'text-sky-600',
};

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

interface StatProps {
  label: string;
  value: string;
  hint?: string;
  tone?: StatTone;
}

export function Stat({ label, value, hint, tone = 'indigo' }: StatProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-extrabold tracking-tight ${toneClasses[tone]}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
