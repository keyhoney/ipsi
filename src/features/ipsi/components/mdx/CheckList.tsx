import { Check } from 'lucide-react';

interface CheckListProps {
  title?: string;
  items: string[];
}

export function CheckList({ title, items }: CheckListProps) {
  return (
    <section className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {title && <h3 className="mb-3 text-base font-bold text-slate-900">{title}</h3>}
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
              <Check className="h-3 w-3" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
