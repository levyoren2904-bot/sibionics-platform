'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Clock, Droplets, Settings, BarChart3, Activity } from 'lucide-react';

export function ProductSpotlight() {
  const t = useTranslations('productSpotlight');

  const features = [
    { icon: <Clock className="w-5 h-5" />, text: t('feature1') },
    { icon: <Droplets className="w-5 h-5" />, text: t('feature2') },
    { icon: <Settings className="w-5 h-5" />, text: t('feature3') },
    { icon: <BarChart3 className="w-5 h-5" />, text: t('feature4') },
  ];

  return (
    <Section background="soft">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Product visual */}
          <div className="flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-sm aspect-square rounded-[32px] bg-gradient-to-br from-brand-blue/5 to-brand-mint/5 border border-border flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-white border-2 border-brand-blue/20 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Activity className="w-16 h-16 text-brand-blue" />
                </div>
                <div className="text-xl font-bold text-text-primary">SIBIONICS GS1</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-block px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-medium mb-4">
              {t('subtitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {t('title')}
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              {t('description')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-bg-card border border-border"
                >
                  <div className="shrink-0 text-brand-blue">{feature.icon}</div>
                  <span className="text-sm font-medium text-text-primary">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/product/gs1">
              <Button size="lg">{t('cta')}</Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
