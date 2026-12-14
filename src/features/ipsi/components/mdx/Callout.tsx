import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, Lightbulb } from 'lucide-react';

type CalloutType = 'info' | 'tip' | 'warning' | 'success';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

const styles: Record<
  CalloutType,
  { container: string; icon: string; title: string; text: string; Icon: typeof Info }
> = {
  info: {
    container: 'border-sky-200 bg-sky-50',
    icon: 'text-sky-600',
    title: 'text-sky-900',
    text: 'text-sky-800',
    Icon: Info,
  },
  tip: {
    container: 'border-indigo-200 bg-indigo-50',
    icon: 'text-indigo-600',
    title: 'text-indigo-900',
    text: 'text-indigo-800',
    Icon: Lightbulb,
  },
  warning: {
    container: 'border-amber-200 bg-amber-50',
    icon: 'text-amber-600',
    title: 'text-amber-900',
    text: 'text-amber-800',
    Icon: AlertTriangle,
  },
  success: {
    container: 'border-emerald-200 bg-emerald-50',
    icon: 'text-emerald-600',
    title: 'text-emerald-900',
    text: 'text-emerald-800',
    Icon: CheckCircle2,
  },
};

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = styles[type];
  const Icon = style.Icon;

  return (
    <aside className={`not-prose my-6 flex gap-3 rounded-xl border p-4 ${style.container}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.icon}`} />
      <div className="min-w-0">
        {title && <p className={`text-sm font-bold ${style.title}`}>{title}</p>}
        <div className={`text-sm leading-6 [&>p]:m-0 [&>p+p]:mt-2 ${style.text}`}>{children}</div>
      </div>
    </aside>
  );
}
