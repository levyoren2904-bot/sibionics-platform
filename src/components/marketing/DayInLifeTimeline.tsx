'use client';

import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { useTranslations } from 'next-intl';
import { Coffee, Dumbbell, Utensils, MoonStar } from 'lucide-react';
import { motion } from 'framer-motion';

const events = [
  {
    time: '07:15',
    icon: Coffee,
    key: 'morning',
    value: 98,
  },
  {
    time: '13:05',
    icon: Utensils,
    key: 'lunch',
    value: 142,
  },
  {
    time: '18:40',
    icon: Dumbbell,
    key: 'workout',
    value: 110,
  },
  {
    time: '23:10',
    icon: MoonStar,
    key: 'night',
    value: 104,
  },
];

export function DayInLifeTimeline() {
  const t = useTranslations('dayTimeline');

  return (
    <Section background="soft">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-text-primary md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-text-secondary md:text-base">
            {t('subtitle')}
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute inset-y-4 start-4 w-px bg-border md:start-1/2" />

          <div className="space-y-8 md:space-y-10">
            {events.map((event, index) => {
              const Icon = event.icon;

              return (
                <motion.div
                  key={event.time}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="relative flex gap-4 md:gap-8"
                >
                  {/* Time + marker */}
                  <div className="relative flex shrink-0 flex-col items-center pt-1 md:w-1/2 md:items-end md:pe-6">
                    <div className="rounded-full bg-bg-card px-2 py-0.5 text-xs font-medium text-text-muted shadow-[--shadow-card]">
                      {event.time}
                    </div>
                    <div className="mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-white shadow-md">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="md:w-1/2">
                    <div className="rounded-[--radius-brand] border border-border bg-bg-card p-4 shadow-[--shadow-card] md:max-w-md">
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-text-primary md:text-base">
                          {t(`events.${event.key}.title`)}
                        </h3>
                        <div className="flex items-baseline gap-1 text-xs text-text-muted">
                          <span className="font-mono text-lg font-bold text-brand-blue">
                            {event.value}
                          </span>
                          <span>mg/dL</span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-text-secondary md:text-sm">
                        {t(`events.${event.key}.description`)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-[11px] text-text-muted">
            {t('disclaimer')}
          </p>
        </div>
      </Container>
    </Section>
  );
}

