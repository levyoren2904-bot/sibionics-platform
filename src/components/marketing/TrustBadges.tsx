'use client';

import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Shield, BarChart3, Lock, HeadphonesIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface TrustItem {
  icon: ReactNode;
  titleKey: string;
  descKey: string;
}

const trustItems: TrustItem[] = [
  { icon: <Shield className="w-8 h-8" />, titleKey: 'regulation', descKey: 'regulation' },
  { icon: <BarChart3 className="w-8 h-8" />, titleKey: 'accuracy', descKey: 'accuracy' },
  { icon: <Lock className="w-8 h-8" />, titleKey: 'privacy', descKey: 'privacy' },
  { icon: <HeadphonesIcon className="w-8 h-8" />, titleKey: 'support', descKey: 'support' },
];

export function TrustBadges() {
  const t = useTranslations('trust');

  return (
    <Section background="soft">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <div
              key={item.titleKey}
              className="bg-bg-card rounded-[--radius-brand] border border-border p-6 text-center hover:shadow-[--shadow-card-hover] transition-all duration-200"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-blue/10 text-brand-blue mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-text-primary mb-2">
                {t(`${item.descKey}.title`)}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {t(`${item.descKey}.description`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
