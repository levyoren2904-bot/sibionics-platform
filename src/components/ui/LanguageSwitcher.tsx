'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = () => {
    const newLocale = locale === 'he' ? 'en' : 'he';
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={switchLocale}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
        'border border-border text-text-secondary hover:text-text-primary hover:bg-bg-soft',
        'transition-all duration-200 cursor-pointer',
        className
      )}
      aria-label={locale === 'he' ? 'Switch to English' : 'עבור לעברית'}
    >
      <Globe className="w-4 h-4" />
      <span>{locale === 'he' ? 'EN' : 'עב'}</span>
    </button>
  );
}
