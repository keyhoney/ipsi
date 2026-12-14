import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  items: FaqItem[];
}

export function FAQ({ items }: FaqProps) {
  return (
    <section className="not-prose my-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm">
      {items.map((item, index) => (
        <details key={index} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
          </summary>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
