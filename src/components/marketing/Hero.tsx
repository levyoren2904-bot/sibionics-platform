'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  HeartPulse,
  TrendingUp,
} from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { useMemo } from 'react';

const heroVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const visualVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const pulseVariants: Variants = {
  animate: {
    scale: [1, 1.04, 1],
    opacity: [0.9, 1, 0.9],
    transition: {
      duration: 2.2,
      repeat: Infinity,
      ease: [0.4, 0, 0.2, 1],
    },
  },
} as const;

const lineVariants: Variants = {
  animate: {
    x: ['0%', '100%'],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'linear' as const,
    },
  },
} as const;

function useHeroGlucosePoints() {
  // Static but looks like a real, calm day-time range curve
  return useMemo(
    () => [92, 98, 104, 111, 118, 124, 120, 114, 108, 102, 96, 94],
    [],
  );
}

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const ArrowIcon = locale === 'he' ? ArrowLeft : ArrowRight;
  const points = useHeroGlucosePoints();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-blue/10 via-bg to-bg pt-12 pb-16 md:pt-20 md:pb-28">
      {/* Ambient orbs */}
      <motion.div
        className="pointer-events-none absolute -top-32 end-0 h-64 w-64 rounded-full bg-brand-mint/20 blur-3xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -start-10 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text content */}
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-bg-card/80 px-3 py-1 text-xs font-medium text-brand-blue shadow-[--shadow-card] border border-border/60">
              <HeartPulse className="h-4 w-4" />
              <span>{t('badge')}</span>
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-text-primary md:text-5xl lg:text-6xl">
              {t('headline')}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary md:text-xl">
              {t('subheadline')}
            </p>

            {/* Stats strip */}
            <div className="mt-6 flex flex-wrap gap-4 rounded-[--radius-brand] border border-border bg-bg-card/70 p-4 text-sm shadow-[--shadow-card] backdrop-blur">
              <div>
                <div className="text-xs font-medium text-text-muted">
                  {t('stats.timeInRangeLabel')}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-mono text-2xl font-bold text-brand-blue">
                    87%
                  </span>
                  <span className="text-xs text-text-muted">
                    {t('stats.timeInRangeContext')}
                  </span>
                </div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="text-xs font-medium text-text-muted">
                  {t('stats.sensorDurationLabel')}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-mono text-2xl font-bold text-text-primary">
                    14
                  </span>
                  <span className="text-xs text-text-muted">
                    {t('stats.sensorDurationSuffix')}
                  </span>
                </div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <TrendingUp className="h-4 w-4 text-brand-mint" />
                <span>{t('stats.disclaimer')}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop">
                <Button
                  size="lg"
                  icon={<ArrowIcon className="h-5 w-5" />}
                  iconPosition="end"
                  className="shadow-md shadow-brand-blue/20"
                >
                  {t('ctaPrimary')}
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button variant="outline" size="lg">
                  {t('ctaSecondary')}
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Visual: sensor + live-like glucose graph */}
          <motion.div
            className="relative flex items-center justify-center"
            initial="hidden"
            animate="visible"
            variants={visualVariants}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            <motion.div
              className="relative flex w-full max-w-md flex-col gap-4 rounded-[32px] border border-border bg-gradient-to-br from-bg-card to-bg-soft p-5 shadow-[--shadow-card]"
              variants={pulseVariants}
              animate="animate"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10">
                    <Activity className="h-7 w-7 text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary">
                      SIBIONICS GS1
                    </div>
                    <div className="text-xs text-text-muted">
                      {t('stats.sensorSubtitle')}
                    </div>
                  </div>
                </div>
                <div className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-medium text-brand-blue">
                  {t('stats.sensorActiveBadge')}
                </div>
              </div>

              {/* Live-style graph */}
              <div className="relative mt-2 h-40 overflow-hidden rounded-2xl border border-border bg-bg-soft">
                <div className="absolute inset-0 flex justify-between px-4 py-3 text-xs text-text-muted">
                  <span>mg/dL</span>
                  <span>{t('stats.realtimeLabel')}</span>
                </div>
                <div className="absolute inset-x-4 bottom-8 top-8 flex items-end justify-between gap-1">
                  {points.map((v, i) => (
                    <div
                      key={i}
                      className="w-2 rounded-t-full bg-brand-blue/60"
                      style={{ height: `${35 + (v / 4)}%` }}
                    />
                  ))}
                  {/* moving highlight */}
                  <motion.div
                    className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/40 to-transparent mix-blend-screen"
                    variants={lineVariants}
                    animate="animate"
                  />
                </div>
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] text-text-muted">
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>24:00</span>
                </div>
              </div>

              {/* Current reading pill */}
              <div className="flex items-center justify-between rounded-2xl bg-bg-card p-3 shadow-[--shadow-card]">
                <div>
                  <div className="text-xs font-medium text-text-muted">
                    {t('stats.currentLabel')}
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-mono text-3xl font-bold text-brand-blue">
                      112
                    </span>
                    <span className="text-xs text-text-muted">mg/dL</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-mint/10 px-2 py-1 text-brand-mint font-medium">
                    <span className="h-2 w-2 rounded-full bg-brand-mint" />
                    {t('stats.inRangeBadge')}
                  </span>
                  <span className="text-text-muted">
                    {t('stats.trendText')}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
