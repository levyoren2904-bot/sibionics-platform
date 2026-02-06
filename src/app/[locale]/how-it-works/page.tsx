import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { Hand, Smartphone, BarChart3, ArrowDown } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'איך זה עובד | SIBIONICS',
  description: 'שלושה צעדים פשוטים להתחיל לנטר את הגלוקוז עם SIBIONICS GS1 – הצמדה, חיבור, ומעקב.',
  openGraph: {
    title: 'איך זה עובד | SIBIONICS',
    description: 'שלושה צעדים פשוטים להתחיל לנטר את הגלוקוז עם SIBIONICS GS1.',
  },
};

const steps = [
  {
    number: 1,
    icon: <Hand className="w-10 h-10" />,
    titleKey: 'step1.title',
    descKey: 'step1.description',
    color: 'bg-brand-blue/10 text-brand-blue',
  },
  {
    number: 2,
    icon: <Smartphone className="w-10 h-10" />,
    titleKey: 'step2.title',
    descKey: 'step2.description',
    color: 'bg-brand-mint/10 text-brand-mint',
  },
  {
    number: 3,
    icon: <BarChart3 className="w-10 h-10" />,
    titleKey: 'step3.title',
    descKey: 'step3.description',
    color: 'bg-brand-blue/10 text-brand-blue',
  },
];

export default function HowItWorksPage() {
  const t = useTranslations('howItWorks');

  return (
    <>
      {/* Header */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Steps */}
      <Section background="soft">
        <Container size="md">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.number}>
                <div className="flex flex-col md:flex-row gap-6 items-start bg-bg-card rounded-[--radius-brand] border border-border p-8">
                  {/* Step number + icon */}
                  <div className="shrink-0">
                    <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center`}>
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-blue text-white text-sm font-bold">
                        {step.number}
                      </span>
                      <h2 className="text-xl md:text-2xl font-bold text-text-primary">
                        {t(step.titleKey)}
                      </h2>
                    </div>
                    <p className="text-text-secondary leading-relaxed text-lg">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="w-6 h-6 text-text-muted" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container size="sm">
          <div className="text-center bg-gradient-to-r from-brand-blue/5 to-brand-mint/5 rounded-[--radius-brand] border border-border p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              {t('cta')}
            </h2>
            <Link href="/shop">
              <Button size="lg">{t('cta')}</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
