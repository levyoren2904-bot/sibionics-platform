'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Heart, TrendingUp } from 'lucide-react';

export function AudiencesSection() {
  const t = useTranslations('audiences');

  return (
    <Section>
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Diabetes */}
          <div className="bg-bg-card rounded-[--radius-brand] border border-border p-8 hover:shadow-[--shadow-card-hover] transition-all duration-200">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-blue/10 text-brand-blue mb-6">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-3">
              {t('diabetes.title')}
            </h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              {t('diabetes.description')}
            </p>
            <Link href="/knowledge">
              <Button variant="outline" size="sm">
                {t('diabetes.cta')}
              </Button>
            </Link>
          </div>

          {/* Lifestyle */}
          <div className="bg-bg-card rounded-[--radius-brand] border border-border p-8 hover:shadow-[--shadow-card-hover] transition-all duration-200">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-mint/10 text-brand-mint mb-6">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-3">
              {t('lifestyle.title')}
            </h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              {t('lifestyle.description')}
            </p>
            <Link href="/knowledge">
              <Button variant="mint" size="sm">
                {t('lifestyle.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
