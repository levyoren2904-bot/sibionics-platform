'use client';

import { useTranslations } from 'next-intl';
import { useCart } from '@/context/CartContext';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShoppingCart } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const t = useTranslations('cart');
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-24">
        <Container size="sm">
          <div className="text-center">
            <ShoppingBag className="w-20 h-20 text-text-muted mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-text-primary mb-3">
              {t('empty')}
            </h1>
            <p className="text-text-secondary mb-8">{t('emptyDescription')}</p>
            <Link href="/shop">
              <Button size="lg" icon={<ShoppingCart className="w-5 h-5" />}>
                {t('goToShop')}
              </Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-12">
      <Container>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-8">
          {t('title')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 md:gap-6 p-4 md:p-6 bg-bg-card rounded-[--radius-brand] border border-border"
              >
                {/* Image */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-gradient-to-br from-brand-blue/10 to-brand-mint/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-brand-blue">GS1</span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-text-primary mb-1">{item.name}</h3>
                  <p className="text-lg font-bold text-brand-blue mb-3">
                    {formatPrice(item.price, item.currency)}
                  </p>

                  <div className="flex items-center gap-4">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-text-muted">{t('quantity')}:</span>
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-bg-soft transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-medium text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-bg-soft transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1.5 text-sm text-text-muted hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      {t('remove')}
                    </button>
                  </div>
                </div>

                {/* Line total */}
                <div className="text-end shrink-0">
                  <p className="font-bold text-text-primary">
                    {formatPrice(item.price * item.quantity, item.currency)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-bg-card rounded-[--radius-brand] border border-border p-6 sticky top-24">
              <h2 className="font-bold text-text-primary mb-6 text-lg">{t('title')}</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">{t('subtotal')}</span>
                  <span className="font-medium text-text-primary">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">{t('shipping')}</span>
                  <span className="font-medium text-brand-mint">{t('shippingFree')}</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-text-primary">{t('total')}</span>
                    <span className="text-xl font-bold text-brand-blue">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" className="block">
                <Button fullWidth size="lg" icon={<ArrowRight className="w-5 h-5 rtl:rotate-180" />} iconPosition="end">
                  {t('checkout')}
                </Button>
              </Link>

              <Link href="/shop" className="block mt-3">
                <Button variant="ghost" fullWidth>
                  {t('continueShopping')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
