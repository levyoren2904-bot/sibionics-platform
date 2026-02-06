import { useTranslations, useLocale } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { ProductCard } from '@/components/commerce/ProductCard';
import { Truck, Shield, Lock, HeadphonesIcon } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'חנות | SIBIONICS',
  description: 'רכשו את חיישן SIBIONICS GS1 – חיישן CGM מתקדם למשך 14 ימים עם משלוח חינם.',
  openGraph: {
    title: 'חנות | SIBIONICS',
    description: 'רכשו את חיישן SIBIONICS GS1 – חיישן CGM מתקדם למשך 14 ימים עם משלוח חינם.',
  },
};

function TrustBar() {
  const t = useTranslations('shop');

  const badges = [
    { icon: <Truck className="w-5 h-5" />, text: t('trustBadge1') },
    { icon: <Shield className="w-5 h-5" />, text: t('trustBadge2') },
    { icon: <Lock className="w-5 h-5" />, text: t('trustBadge3') },
    { icon: <HeadphonesIcon className="w-5 h-5" />, text: t('trustBadge4') },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
      {badges.map((badge) => (
        <div
          key={badge.text}
          className="flex items-center gap-3 p-4 rounded-[--radius-brand] bg-bg-card border border-border"
        >
          <div className="text-brand-blue">{badge.icon}</div>
          <span className="text-sm font-medium text-text-primary">{badge.text}</span>
        </div>
      ))}
    </div>
  );
}

function ShopFilters() {
  const t = useTranslations('shop');

  return (
    <div className="flex flex-wrap items-center gap-3 mb-8">
      <button className="px-4 py-2 rounded-full bg-brand-blue text-white text-sm font-medium cursor-pointer">
        {t('allProducts')}
      </button>
      <button className="px-4 py-2 rounded-full bg-bg-card border border-border text-sm font-medium text-text-secondary hover:border-brand-blue/50 transition-colors cursor-pointer">
        {t('sensors')}
      </button>
      <button className="px-4 py-2 rounded-full bg-bg-card border border-border text-sm font-medium text-text-secondary hover:border-brand-blue/50 transition-colors cursor-pointer">
        {t('accessories')}
      </button>
    </div>
  );
}

export default function ShopPage() {
  const t = useTranslations('shop');
  const p = useTranslations('product.gs1');
  const locale = useLocale();
  const isHebrew = locale === 'he';

  const products = [
    {
      id: 'gs1-single',
      name: p('name'),
      description: p('shortDescription'),
      price: 299,
      href: '/product/gs1',
      badge: isHebrew ? 'חדש' : 'New',
    },
    {
      id: 'gs1-pack-2',
      name: isHebrew
        ? 'SIBIONICS GS1 – מארז זוגי'
        : 'SIBIONICS GS1 – 2-Sensor Pack',
      description: isHebrew
        ? 'שני חיישנים לחודש שלם של ניטור רציף. חסכו ₪49 לעומת רכישת יחידות בודדות.'
        : 'Two sensors for a full month of continuous monitoring. Save ₪49 compared to single sensors.',
      price: 549,
      href: '/product/gs1',
      badge: isHebrew ? 'חיסכון' : 'Value',
    },
    {
      id: 'gs1-pack-3',
      name: isHebrew
        ? 'SIBIONICS GS1 – מארז שלישייה'
        : 'SIBIONICS GS1 – 3-Sensor Pack',
      description: isHebrew
        ? 'שלושה חיישנים ל-6 שבועות של ניטור רציף. ערך מעולה למשתמשים קבועים.'
        : 'Three sensors for 6 weeks of continuous monitoring. Great value for regular users.',
      price: 799,
      href: '/product/gs1',
      badge: isHebrew ? 'הכי משתלם' : 'Best value',
    },
    {
      id: 'gs1-starter',
      name: isHebrew
        ? 'SIBIONICS GS1 – ערכת התחלה'
        : 'SIBIONICS GS1 – Starter Kit',
      description: isHebrew
        ? 'חיישן GS1 + מדריך מקיף + תמיכה מורחבת – הדרך המושלמת להתחיל.'
        : 'GS1 sensor + full guide + extended support – the perfect way to start.',
      price: 329,
      href: '/product/gs1',
    },
  ];

  return (
    <div className="py-12 md:py-16">
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Trust Bar */}
        <TrustBar />

        {/* Filters */}
        <ShopFilters />

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              href={product.href}
              badge={product.badge}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
