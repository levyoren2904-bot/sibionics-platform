import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { BarChart3, Target, AlertTriangle } from 'lucide-react';
import { PerformanceChart } from '@/components/marketing/PerformanceChart';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'דיוק | SIBIONICS',
  description: 'נתוני דיוק SIBIONICS GS1 – MARD, רשת Clarke, וביצועים לאורך 14 ימים. מבוסס מחקרים קליניים.',
  openGraph: {
    title: 'דיוק | SIBIONICS',
    description: 'נתוני דיוק SIBIONICS GS1 – MARD, רשת Clarke, וביצועים לאורך 14 ימים.',
  },
};

export default function AccuracyPage() {
  const t = useTranslations('accuracyPage');

  return (
    <>
      {/* Hero */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-brand-blue/10 text-brand-blue mb-6">
              <Target className="w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      {/* MARD Section */}
      <Section background="soft">
        <Container size="md">
          <div className="bg-bg-card rounded-[--radius-brand] border border-border p-8 md:p-12">
            <div className="flex items-start gap-6 flex-col md:flex-row">
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                <BarChart3 className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-text-primary mb-4">
                  {t('mard.title')}
                </h2>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {t('mard.description')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-brand-blue/5 rounded-xl p-6 text-center border border-brand-blue/20">
                    <div className="text-sm font-medium text-brand-blue mb-2">
                      {t('mard.value')}
                    </div>
                    <div className="text-4xl font-bold text-brand-blue">
                      {t('mard.result')}
                    </div>
                  </div>
                  <div className="bg-bg-soft rounded-xl p-6 text-center border border-border">
                    <div className="text-sm text-text-muted mb-2">
                      {t('mard.comparison')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Clarke Error Grid */}
      <Section>
        <Container size="md">
          <div className="bg-bg-card rounded-[--radius-brand] border border-border p-8 md:p-12">
            <div className="flex items-start gap-6 flex-col md:flex-row">
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-brand-mint/10 text-brand-mint flex items-center justify-center">
                <Target className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-text-primary mb-4">
                  {t('clarke.title')}
                </h2>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {t('clarke.description')}
                </p>
                <div className="bg-brand-mint/5 rounded-xl p-6 border border-brand-mint/20">
                  <div className="text-sm font-medium text-brand-mint mb-1">
                    {t('clarke.zoneA')}
                  </div>
                  <div className="text-4xl font-bold text-brand-mint mb-2">
                    {t('clarke.zoneAValue')}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {t('clarke.zoneADesc')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Performance Over Time */}
      <Section background="soft">
        <Container size="md">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              {t('performance.title')}
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              {t('performance.description')}
            </p>
          </div>
          <PerformanceChart />
        </Container>
      </Section>

      {/* Disclaimer */}
      <Section>
        <Container size="md">
          <div className="flex items-start gap-4 p-6 bg-amber-50 rounded-[--radius-brand] border border-amber-200">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              {t('disclaimer')}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
