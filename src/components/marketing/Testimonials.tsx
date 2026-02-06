'use client';

import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useTranslations } from 'next-intl';

const testimonialIds = ['1', '2', '3'] as const;

export function Testimonials() {
  const t = useTranslations('testimonials');

  return (
    <Section>
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-text-primary md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-text-secondary md:text-base">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonialIds.map((id, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex h-full flex-col rounded-[--radius-brand] border border-border bg-bg-card p-6 shadow-[--shadow-card]"
            >
              <Quote className="mb-4 h-5 w-5 text-brand-blue" />
              <p className="flex-1 text-sm leading-relaxed text-text-secondary">
                {t(`items.${id}.text`)}
              </p>
              <div className="mt-5 text-sm">
                <div className="font-semibold text-text-primary">
                  {t(`items.${id}.name`)}
                </div>
                <div className="text-xs text-text-muted">
                  {t(`items.${id}.role`)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

