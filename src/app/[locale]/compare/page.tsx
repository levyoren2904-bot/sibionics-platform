import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { Check, X as XIcon, Minus } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'השוואה | SIBIONICS',
  description: 'השוו את SIBIONICS GS1 למערכות CGM אחרות – משך שימוש, כיול, עמידות במים ועוד.',
  openGraph: {
    title: 'השוואה | SIBIONICS',
    description: 'השוו את SIBIONICS GS1 למערכות CGM אחרות.',
  },
};

type RowData = {
  featureKey: string;
  sibKey: string;
  compAKey: string;
  compBKey: string;
  sibWin?: boolean;
};

const rows: RowData[] = [
  { featureKey: 'duration', sibKey: 'durationVal', compAKey: 'durationA', compBKey: 'durationB', sibWin: true },
  { featureKey: 'calibration', sibKey: 'calibrationVal', compAKey: 'calibrationA', compBKey: 'calibrationB', sibWin: true },
  { featureKey: 'waterproof', sibKey: 'waterprofVal', compAKey: 'waterproofA', compBKey: 'waterproofB' },
  { featureKey: 'warmup', sibKey: 'warmupVal', compAKey: 'warmupA', compBKey: 'warmupB', sibWin: true },
  { featureKey: 'alerts', sibKey: 'alertsVal', compAKey: 'alertsA', compBKey: 'alertsB' },
  { featureKey: 'sharing', sibKey: 'sharingVal', compAKey: 'sharingA', compBKey: 'sharingB', sibWin: true },
  { featureKey: 'price', sibKey: 'priceVal', compAKey: 'priceA', compBKey: 'priceB', sibWin: true },
];

export default function ComparePage() {
  const t = useTranslations('compare');

  return (
    <>
      <Section>
        <Container size="md">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      <Section background="soft">
        <Container>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr>
                  <th className="p-4 text-start text-sm font-semibold text-text-secondary bg-bg-soft rounded-ts-[--radius-brand]">
                    {t('feature')}
                  </th>
                  <th className="p-4 text-center text-sm font-bold text-brand-blue bg-brand-blue/5">
                    {t('sibionics')}
                  </th>
                  <th className="p-4 text-center text-sm font-semibold text-text-secondary bg-bg-soft">
                    {t('competitorA')}
                  </th>
                  <th className="p-4 text-center text-sm font-semibold text-text-secondary bg-bg-soft rounded-te-[--radius-brand]">
                    {t('competitorB')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.featureKey}
                    className={index % 2 === 0 ? 'bg-bg-card' : 'bg-bg-soft/50'}
                  >
                    <td className="p-4 text-sm font-medium text-text-primary">
                      {t(row.featureKey)}
                    </td>
                    <td className={`p-4 text-center text-sm font-semibold ${row.sibWin ? 'text-brand-blue bg-brand-blue/5' : 'text-text-primary'}`}>
                      {t(row.sibKey)}
                    </td>
                    <td className="p-4 text-center text-sm text-text-secondary">
                      {t(row.compAKey)}
                    </td>
                    <td className="p-4 text-center text-sm text-text-secondary">
                      {t(row.compBKey)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center mt-10">
            <Link href="/shop">
              <Button size="lg">{t('cta')}</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
