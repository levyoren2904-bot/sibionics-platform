'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { useTranslations } from 'next-intl';

const DAYS = 14;

export function PerformanceChart() {
  const t = useTranslations('accuracyPage');

  // Simulated, smooth accuracy line over 14 days
  const values = useMemo(
    () => Array.from({ length: DAYS }, (_, i) => 90 + Math.sin(i / 2) * 4),
    [],
  );

  const maxValue = 100;
  const minValue = 80;

  return (
    <div className="overflow-hidden rounded-[--radius-brand] border border-border bg-gradient-to-b from-bg-card to-bg-soft p-4 md:p-6">
      {/* Grid background */}
      <div className="relative h-56 w-full">
        <div className="pointer-events-none absolute inset-0">
          {/* horizontal grid lines */}
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="absolute inset-x-0 border-t border-dashed border-border/60"
              style={{ top: `${(row / 4) * 100}%` }}
            />
          ))}
        </div>

        {/* Bars + markers */}
        <div className="absolute inset-0 flex items-end justify-between gap-1 px-2 pb-6 pt-4">
          {values.map((v, i) => {
            const height =
              ((v - minValue) / (maxValue - minValue || 1)) * 80 + 10;
            const isKeyDay = i === 0 || i === 6 || i === 13;
            const label =
              i === 0
                ? t('performance.day1')
                : i === 6
                ? t('performance.day7')
                : i === 13
                ? t('performance.day14')
                : null;

            return (
              <div
                key={i}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.8, delay: i * 0.03 }}
                  className="relative w-2 rounded-full bg-gradient-to-t from-brand-blue/80 via-brand-blue/60 to-brand-mint/70 shadow-sm"
                >
                  {/* Glow dot on top */}
                  <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-mint shadow-[0_0_0_6px_rgba(45,212,191,0.35)]" />
                </motion.div>
                {isKeyDay && (
                  <span className="mt-1 text-xs text-text-muted">{label}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Y-axis labels */}
        <div className="pointer-events-none absolute inset-y-4 start-0 flex flex-col justify-between text-[11px] text-text-muted ps-1">
          <span>{maxValue}%</span>
          <span>{Math.round((maxValue + minValue) / 2)}%</span>
          <span>{minValue}%</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm">
        <div className="inline-flex items-center gap-2 text-brand-blue font-medium">
          <TrendingUp className="h-4 w-4" />
          <span>{t('performance.consistent')}</span>
        </div>
        <p className="text-text-muted">
          {t('disclaimer')}
        </p>
      </div>
    </div>
  );
}

