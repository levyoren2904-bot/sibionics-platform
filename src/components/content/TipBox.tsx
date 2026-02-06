import { Zap } from 'lucide-react';
import type { ReactNode } from 'react';

interface TipBoxProps {
  children: ReactNode;
  title?: string;
}

export function TipBox({ children, title = 'טיפ' }: TipBoxProps) {
  return (
    <div className="my-6 p-5 bg-brand-mint/5 rounded-[--radius-brand] border border-brand-mint/20">
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-mint/10 text-brand-mint flex items-center justify-center">
          <Zap className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-brand-mint mb-1">{title}</h4>
          <div className="text-sm text-text-secondary leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
