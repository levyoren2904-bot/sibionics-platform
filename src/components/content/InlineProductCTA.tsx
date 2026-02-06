'use client';

import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { Activity, ArrowLeft } from 'lucide-react';

interface InlineProductCTAProps {
  title?: string;
  description?: string;
  href?: string;
  ctaText?: string;
}

export function InlineProductCTA({
  title = 'SIBIONICS GS1',
  description = 'חיישן CGM מתקדם למשך 14 ימים – ללא כיול, ללא כאב, עם אפליקציה חכמה.',
  href = '/product/gs1',
  ctaText = 'לפרטים נוספים',
}: InlineProductCTAProps) {
  return (
    <div className="my-8 bg-gradient-to-r from-brand-blue/5 to-brand-mint/5 rounded-[--radius-brand] border border-border p-6">
      <div className="flex items-center gap-4">
        <div className="shrink-0 w-14 h-14 rounded-xl bg-brand-blue/10 flex items-center justify-center">
          <Activity className="w-7 h-7 text-brand-blue" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-text-primary mb-1">{title}</h4>
          <p className="text-sm text-text-secondary">{description}</p>
        </div>
        <Link href={href} className="shrink-0">
          <Button size="sm" icon={<ArrowLeft className="w-4 h-4" />} iconPosition="end">
            {ctaText}
          </Button>
        </Link>
      </div>
    </div>
  );
}
