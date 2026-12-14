type SegmentTone = 'indigo' | 'sky' | 'emerald' | 'amber' | 'rose' | 'slate';

const toneClasses: Record<SegmentTone, string> = {
  indigo: 'bg-indigo-600',
  sky: 'bg-sky-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  slate: 'bg-slate-400',
};

interface Segment {
  label: string;
  value: number;
  tone?: SegmentTone;
}

interface RatioBarProps {
  title?: string;
  segments: Segment[];
}

export function RatioBar({ title, segments }: RatioBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;

  return (
    <section className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-4 text-base font-bold text-slate-900">{title}</h3>}
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
        {segments.map((segment, index) => (
          <div
            key={index}
            className={toneClasses[segment.tone ?? 'indigo']}
            style={{ width: `${(segment.value / total) * 100}%` }}
            title={`${segment.label} ${Math.round((segment.value / total) * 100)}%`}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {segments.map((segment, index) => (
          <span key={index} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
            <span className={`h-2.5 w-2.5 rounded-full ${toneClasses[segment.tone ?? 'indigo']}`} />
            {segment.label}
            <span className="font-semibold text-slate-900">
              {Math.round((segment.value / total) * 100)}%
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
