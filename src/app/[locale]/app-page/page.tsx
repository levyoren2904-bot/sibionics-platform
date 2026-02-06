import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import {
  BarChart3,
  Bell,
  Share2,
  FileText,
  History,
  StickyNote,
  Smartphone,
  Download,
} from 'lucide-react';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'האפליקציה | SIBIONICS',
  description: 'אפליקציית SIBIONICS – כלי חכם לניהול הגלוקוז שלכם. מעקב בזמן אמת, התראות, שיתוף נתונים ודוחות.',
  openGraph: {
    title: 'האפליקציה | SIBIONICS',
    description: 'אפליקציית SIBIONICS – כלי חכם לניהול הגלוקוז שלכם.',
  },
};

interface FeatureInfo {
  icon: ReactNode;
  key: string;
}

const features: FeatureInfo[] = [
  { icon: <BarChart3 className="w-6 h-6" />, key: 'realtime' },
  { icon: <Bell className="w-6 h-6" />, key: 'alerts' },
  { icon: <Share2 className="w-6 h-6" />, key: 'sharing' },
  { icon: <FileText className="w-6 h-6" />, key: 'reports' },
  { icon: <History className="w-6 h-6" />, key: 'history' },
  { icon: <StickyNote className="w-6 h-6" />, key: 'notes' },
];

export default function AppPage() {
  const t = useTranslations('appPage');

  return (
    <>
      {/* Hero */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-brand-blue/10 text-brand-blue mb-6">
              <Smartphone className="w-10 h-10" />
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

      {/* Features grid */}
      <Section background="soft">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.key}
                className="bg-bg-card rounded-[--radius-brand] border border-border p-6 hover:shadow-[--shadow-card-hover] transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-text-primary mb-2">
                  {t(`features.${feature.key}.title`)}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {t(`features.${feature.key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* App Visual */}
      <Section>
        <Container size="sm">
          <div className="flex justify-center">
            <div className="relative w-72 h-[550px] rounded-[44px] bg-gradient-to-b from-text-primary to-text-secondary p-3 shadow-2xl">
              <div className="w-full h-full rounded-[36px] bg-bg-card overflow-hidden flex flex-col">
                <div className="flex items-center justify-between px-5 py-3 bg-brand-blue text-white text-xs font-medium">
                  <span>9:41</span>
                  <span>SIBIONICS</span>
                  <span>100%</span>
                </div>
                <div className="flex-1 p-5 flex flex-col">
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-brand-blue mb-1">108</div>
                    <div className="text-sm text-text-muted">mg/dL</div>
                    <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-brand-mint/10 text-brand-mint text-xs font-medium">
                      ✓ בטווח המטרה
                    </div>
                  </div>
                  <div className="w-full h-28 rounded-xl bg-bg-soft border border-border flex items-end justify-around px-2 pb-2 mb-4">
                    {[35, 42, 55, 48, 60, 65, 58, 52, 45, 50, 55, 48, 42, 38, 45, 52].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="w-1.5 rounded-t bg-brand-blue/50"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-bg-soft text-xs">
                      <span className="text-text-muted">ממוצע יומי</span>
                      <span className="font-medium text-text-primary">115 mg/dL</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-bg-soft text-xs">
                      <span className="text-text-muted">זמן בטווח</span>
                      <span className="font-medium text-brand-mint">87%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-bg-soft text-xs">
                      <span className="text-text-muted">חיישן פעיל</span>
                      <span className="font-medium text-text-primary">יום 8 מתוך 14</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Download */}
      <Section background="blue">
        <Container size="sm">
          <div className="text-center">
            <Download className="w-12 h-12 text-brand-blue mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
              {t('download')}
            </h2>
            <p className="text-text-secondary mb-6">{t('compatibility')}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg">
                App Store
              </Button>
              <Button variant="outline" size="lg">
                Google Play
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
