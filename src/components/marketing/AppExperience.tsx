'use client';

import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { BarChart3, Bell, Share2, FileText, Smartphone } from 'lucide-react';
import type { ReactNode } from 'react';

interface Feature {
  icon: ReactNode;
  key: string;
}

const features: Feature[] = [
  { icon: <BarChart3 className="w-6 h-6" />, key: 'feature1' },
  { icon: <Bell className="w-6 h-6" />, key: 'feature2' },
  { icon: <Share2 className="w-6 h-6" />, key: 'feature3' },
  { icon: <FileText className="w-6 h-6" />, key: 'feature4' },
];

export function AppExperience() {
  const t = useTranslations('appExperience');

  return (
    <Section>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {t('title')}
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              {t('subtitle')}
            </p>
            <div className="space-y-4">
              {features.map((feature) => (
                <div
                  key={feature.key}
                  className="flex gap-4 p-4 rounded-[--radius-brand] bg-bg-soft border border-border hover:bg-bg-card transition-colors"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">
                      {t(`${feature.key}.title`)}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {t(`${feature.key}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* App visual */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-[500px] rounded-[40px] bg-gradient-to-b from-text-primary to-text-secondary p-3 shadow-xl">
              <div className="w-full h-full rounded-[32px] bg-bg-card overflow-hidden flex flex-col">
                {/* Status bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-brand-blue text-white text-xs">
                  <span>9:41</span>
                  <span>SIBIONICS</span>
                  <span>100%</span>
                </div>
                {/* App content */}
                <div className="flex-1 p-4 flex flex-col items-center justify-center">
                  <Smartphone className="w-12 h-12 text-brand-blue mb-3" />
                  <div className="text-4xl font-bold text-brand-blue mb-1">112</div>
                  <div className="text-sm text-text-muted mb-4">mg/dL</div>
                  {/* Graph placeholder */}
                  <div className="w-full h-24 rounded-xl bg-bg-soft border border-border flex items-end justify-around px-2 pb-2">
                    {[40, 55, 50, 65, 60, 70, 55, 50, 45, 60, 65, 58].map((h, i) => (
                      <div
                        key={i}
                        className="w-2 rounded-t bg-brand-blue/60"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-text-muted mt-3">{t('downloadTitle')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
