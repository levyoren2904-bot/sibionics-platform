'use client';

import { motion, type Variants } from 'framer-motion';
import { Activity } from 'lucide-react';
import { useTranslations } from 'next-intl';

const pulse: Variants = {
  animate: {
    scale: [1, 1.08, 1],
    transition: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function LocaleLoading() {
  const t = useTranslations('loading');

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-bg-soft">
      <div className="flex flex-col items-center gap-4 rounded-[24px] border border-border bg-bg-card px-8 py-6 shadow-[--shadow-card]">
        <div className="relative flex items-center justify-center">
          <motion.div
            className="h-16 w-16 rounded-full border-2 border-brand-blue/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10"
            variants={pulse}
            animate="animate"
          >
            <Activity className="h-6 w-6 text-brand-blue" />
          </motion.div>
        </div>
        <div className="text-center text-sm text-text-secondary">
          <div className="font-medium text-text-primary">{t('title')}</div>
          <div className="mt-1 text-xs text-text-muted">{t('subtitle')}</div>
        </div>
      </div>
    </div>
  );
}

