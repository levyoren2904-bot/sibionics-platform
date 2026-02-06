'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useCart } from '@/context/CartContext';
import { Container } from './Container';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'shop', href: '/shop' },
  { key: 'howItWorks', href: '/how-it-works' },
  { key: 'compare', href: '/compare' },
  { key: 'app', href: '/app-page' },
  { key: 'accuracy', href: '/accuracy' },
  { key: 'knowledge', href: '/knowledge' },
  { key: 'support', href: '/support' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-bg-card/80 backdrop-blur-lg border-b border-border shadow-[--shadow-header]">
      <Container>
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-bold text-brand-blue tracking-tight">
              SIBIONICS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-blue transition-colors rounded-lg hover:bg-bg-soft"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <button
              onClick={toggleCart}
              className="relative p-2 rounded-full text-text-secondary hover:text-brand-blue hover:bg-bg-soft transition-colors cursor-pointer"
              aria-label={t('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -end-0.5 w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-brand-blue rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full text-text-secondary hover:text-brand-blue hover:bg-bg-soft transition-colors cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Nav */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 border-t border-border bg-bg-card',
          mobileOpen ? 'max-h-96' : 'max-h-0 border-t-0'
        )}
      >
        <Container>
          <nav className="py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-text-secondary hover:text-brand-blue hover:bg-bg-soft rounded-lg transition-colors"
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-brand-blue hover:bg-brand-blue/5 rounded-lg transition-colors"
            >
              {t('contact')}
            </Link>
          </nav>
        </Container>
      </div>
    </header>
  );
}
