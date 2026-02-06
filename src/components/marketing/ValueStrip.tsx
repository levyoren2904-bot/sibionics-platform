'use client';

import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Clock, Heart, Wifi, Smartphone } from 'lucide-react';
import type { ReactNode } from 'react';

interface ValueItem {
  icon: ReactNode;
  titleKey: string;
  descKey: string;
}

const values: ValueItem[] = [
  { icon: <Clock className="w-7 h-7" />, titleKey: 'duration', descKey: 'durationDesc' },
  { icon: <Heart className="w-7 h-7" />, titleKey: 'painless', descKey: 'painlessDesc' },
  { icon: <Wifi className="w-7 h-7" />, titleKey: 'realtime', descKey: 'realtimeDesc' },
  { icon: <Smartphone className="w-7 h-7" />, titleKey: 'app', descKey: 'appDesc' },
];

export function ValueStrip() {
  const t = useTranslations('valueStrip');

  return (
    <section className="py-12 md:py-16 bg-bg-card border-y border-border">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {values.map((item) => (
            <div key={item.titleKey} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-blue/10 text-brand-blue mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-text-primary mb-1">
                {t(item.titleKey)}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {t(item.descKey)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
