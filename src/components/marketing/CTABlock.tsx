'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

export function CTABlock() {
  const t = useTranslations('finalCta');

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-brand-blue to-brand-blue/90">
      <Container size="md">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/shop">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-brand-blue hover:bg-white/90"
              >
                {t('cta')}
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-white/50 text-white hover:bg-white/10 hover:text-white"
              >
                {t('secondaryCta')}
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
