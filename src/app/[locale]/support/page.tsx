import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { Settings, Wrench, Shield, MessageCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'תמיכה | SIBIONICS',
  description: 'מרכז תמיכה SIBIONICS – מדריכי התקנה, פתרון בעיות, בטיחות ויצירת קשר.',
  openGraph: {
    title: 'תמיכה | SIBIONICS',
    description: 'מרכז תמיכה SIBIONICS – אנחנו כאן לעזור.',
  },
};

export default function SupportPage() {
  const t = useTranslations('support');

  const setupGuides = [
    { question: t('setup.guide1'), answer: t('setup.guide1Content') },
    { question: t('setup.guide2'), answer: t('setup.guide2Content') },
  ];

  const troubleshooting = [
    { question: t('troubleshooting.issue1'), answer: t('troubleshooting.issue1Content') },
    { question: t('troubleshooting.issue2'), answer: t('troubleshooting.issue2Content') },
  ];

  const safety = [
    { question: t('safety.info1'), answer: t('safety.info1Content') },
    { question: t('safety.info2'), answer: t('safety.info2Content') },
  ];

  return (
    <>
      {/* Header */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Setup */}
      <Section background="soft">
        <Container size="md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                {t('setup.title')}
              </h2>
              <p className="text-sm text-text-secondary">{t('setup.description')}</p>
            </div>
          </div>
          <Accordion items={setupGuides} />
        </Container>
      </Section>

      {/* Troubleshooting */}
      <Section>
        <Container size="md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-brand-mint/10 text-brand-mint flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                {t('troubleshooting.title')}
              </h2>
              <p className="text-sm text-text-secondary">{t('troubleshooting.description')}</p>
            </div>
          </div>
          <Accordion items={troubleshooting} />
        </Container>
      </Section>

      {/* Safety */}
      <Section background="soft">
        <Container size="md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                {t('safety.title')}
              </h2>
              <p className="text-sm text-text-secondary">{t('safety.description')}</p>
            </div>
          </div>
          <Accordion items={safety} />
        </Container>
      </Section>

      {/* Contact CTA */}
      <Section>
        <Container size="sm">
          <div className="text-center bg-gradient-to-r from-brand-blue/5 to-brand-mint/5 rounded-[--radius-brand] border border-border p-10">
            <MessageCircle className="w-12 h-12 text-brand-blue mx-auto mb-4" />
            <h2 className="text-xl font-bold text-text-primary mb-4">
              {t('contactCta')}
            </h2>
            <Link href="/contact">
              <Button size="lg">
                {t('contactCta')}
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
