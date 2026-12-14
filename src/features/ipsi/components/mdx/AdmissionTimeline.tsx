interface TimelineItem {
  date: string;
  title: string;
  note?: string;
}

interface AdmissionTimelineProps {
  title?: string;
  items: TimelineItem[];
}

export function AdmissionTimeline({ title, items }: AdmissionTimelineProps) {
  return (
    <section className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-4 text-base font-bold text-slate-900">{title}</h3>}
      <ol className="relative space-y-5 border-l border-slate-200 pl-5">
        {items.map((item, index) => (
          <li key={index} className="relative">
            <span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white" />
            <p className="text-xs font-semibold text-indigo-600">{item.date}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">{item.title}</p>
            {item.note && <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
