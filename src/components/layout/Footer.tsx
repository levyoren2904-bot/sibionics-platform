'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from './Container';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-bg-soft border-t border-border">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block">
                <span className="text-xl font-bold text-brand-blue tracking-tight">
                  SIBIONICS
                </span>
              </Link>
              <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                {t('description')}
              </p>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-semibold text-text-primary mb-4">{t('products')}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/product/gs1" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    SIBIONICS GS1
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('shop')}
                  </Link>
                </li>
                <li>
                  <Link href="/app-page" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('app')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-text-primary mb-4">{t('resources')}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/knowledge" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('knowledge')}
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('howItWorks')}
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('support')}
                  </Link>
                </li>
                <li>
                  <Link href="/accuracy" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('accuracy')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-text-primary mb-4">{t('company')}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact" className="text-sm text-text-secondary hover:text-brand-blue transition-colors">
                    {nav('contact')}
                  </Link>
                </li>
                <li>
                  <span className="text-sm text-text-muted">{t('about')}</span>
                </li>
                <li>
                  <span className="text-sm text-text-muted">{t('privacy')}</span>
                </li>
                <li>
                  <span className="text-sm text-text-muted">{t('terms')}</span>
                </li>
                <li>
                  <span className="text-sm text-text-muted">{t('accessibility')}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-text-muted">{t('copyright')}</p>
              <p className="text-xs text-text-muted max-w-lg text-center md:text-end">
                {t('disclaimer')}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
