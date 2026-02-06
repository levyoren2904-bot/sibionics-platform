import { Lightbulb } from 'lucide-react';
import type { ReactNode } from 'react';

interface InsightBoxProps {
  children: ReactNode;
  title?: string;
}

export function InsightBox({ children, title = 'תובנה' }: InsightBoxProps) {
  return (
    <div className="my-6 p-5 bg-brand-blue/5 rounded-[--radius-brand] border border-brand-blue/20">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-brand-blue mb-1">{title}</h4>
          <div className="text-sm text-text-secondary leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
