interface Bar {
  label: string;
  value: number;
  highlight?: boolean;
}

interface BarChartProps {
  title?: string;
  unit?: string;
  bars: Bar[];
}

export function BarChart({ title, unit = '', bars }: BarChartProps) {
  const max = Math.max(...bars.map((bar) => bar.value), 1);

  return (
    <section className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-4 text-base font-bold text-slate-900">{title}</h3>}
      <div className="space-y-3">
        {bars.map((bar, index) => (
          <div key={index}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">{bar.label}</span>
              <span className="font-semibold text-slate-900">
                {bar.value}
                {unit}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all ${
                  bar.highlight
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600'
                    : 'bg-indigo-300'
                }`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
