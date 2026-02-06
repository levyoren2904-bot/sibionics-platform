'use client';

import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { ProductGallery } from '@/components/commerce/ProductGallery';
import { useCart } from '@/context/CartContext';
import { Link } from '@/i18n/navigation';
import {
  ShoppingCart,
  Clock,
  Settings,
  Droplets,
  Smartphone,
  Package,
  Wifi,
  Shield,
  AlertTriangle,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function ProductGS1Page() {
  const t = useTranslations('product.gs1');
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: 'gs1-single',
      name: t('name'),
      price: 299,
      image: '/images/gs1.png',
      currency: '₪',
    });
  };

  const highlights = [
    { icon: <Clock className="w-5 h-5" />, text: t('highlights.h1') },
    { icon: <Settings className="w-5 h-5" />, text: t('highlights.h2') },
    { icon: <Droplets className="w-5 h-5" />, text: t('highlights.h3') },
    { icon: <Smartphone className="w-5 h-5" />, text: t('highlights.h4') },
  ];

  const boxContents = [
    t('boxContents.item1'),
    t('boxContents.item2'),
    t('boxContents.item3'),
    t('boxContents.item4'),
    t('boxContents.item5'),
  ];

  const faqItems = [
    { question: t('faq.q1'), answer: t('faq.a1') },
    { question: t('faq.q2'), answer: t('faq.a2') },
    { question: t('faq.q3'), answer: t('faq.a3') },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Gallery */}
            <ProductGallery
              images={['front', 'side', 'app', 'arm']}
              productName="SIBIONICS GS1"
            />

            {/* Product Info */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
                {t('name')}
              </h1>
              <p className="text-text-secondary mb-6">{t('shortDescription')}</p>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-brand-blue">
                  {formatPrice(299, t('currency'))}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-8">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  icon={<ShoppingCart className="w-5 h-5" />}
                >
                  {t('addToCart')}
                </Button>
                <Link href="/checkout">
                  <Button variant="outline" size="lg" onClick={handleAddToCart}>
                    {t('buyNow')}
                  </Button>
                </Link>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h3 className="font-semibold text-text-primary">{t('highlights.title')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-bg-soft border border-border"
                    >
                      <div className="text-brand-blue">{h.icon}</div>
                      <span className="text-sm font-medium text-text-primary">{h.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Box Contents */}
      <Section background="soft">
        <Container size="md">
          <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">
            {t('boxContents.title')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {boxContents.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-bg-card rounded-[--radius-brand] border border-border"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-text-primary">{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* App Integration */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-blue/10 text-brand-blue mb-6">
              <Wifi className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              {t('appIntegration.title')}
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('appIntegration.description')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Accuracy */}
      <Section background="blue">
        <Container size="md">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              {t('accuracy.title')}
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-6">
              {t('accuracy.description')}
            </p>
            <Link href="/accuracy">
              <Button variant="outline">{t('accuracy.title')}</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Safety */}
      <Section>
        <Container size="md">
          <div className="bg-bg-soft rounded-[--radius-brand] border border-border p-8">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-3">
                  {t('safety.title')}
                </h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  {t('safety.description')}
                </p>
                <div className="flex items-start gap-2 p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">{t('safety.disclaimer')}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section background="soft">
        <Container size="md">
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
            {t('faq.title')}
          </h2>
          <Accordion items={faqItems} />
        </Container>
      </Section>

      {/* Cross-sell */}
      <Section>
        <Container size="md">
          <div className="text-center bg-gradient-to-r from-brand-blue/5 to-brand-mint/5 rounded-[--radius-brand] border border-border p-8">
            <h2 className="text-xl font-bold text-text-primary mb-3">
              חיסכון במארזים
            </h2>
            <p className="text-text-secondary mb-6">
              רכשו מארז של 2 או 3 חיישנים וחסכו עד 10% מהמחיר
            </p>
            <Link href="/shop">
              <Button>צפו במארזים</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
