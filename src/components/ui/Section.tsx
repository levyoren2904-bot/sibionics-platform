import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type SectionBackground = 'default' | 'soft' | 'card' | 'blue' | 'mint';

interface SectionProps {
  children: ReactNode;
  background?: SectionBackground;
  className?: string;
  id?: string;
}

const bgStyles: Record<SectionBackground, string> = {
  default: 'bg-bg',
  soft: 'bg-bg-soft',
  card: 'bg-bg-card',
  blue: 'bg-brand-blue/5',
  mint: 'bg-brand-mint/5',
};

export function Section({
  children,
  background = 'default',
  className,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24',
        bgStyles[background],
        className
      )}
    >
      {children}
    </section>
  );
}
