'use client';

import { useTranslations } from 'next-intl';
import { useCart } from '@/context/CartContext';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const t = useTranslations('cart');
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/30 z-50 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 end-0 h-full w-full max-w-md bg-bg-card z-50 shadow-xl',
          'transition-transform duration-300 ease-in-out',
          'flex flex-col',
          isOpen ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">{t('title')}</h2>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-bg-soft transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-text-muted mb-4" />
              <p className="text-text-secondary mb-2">{t('empty')}</p>
              <p className="text-sm text-text-muted mb-6">{t('emptyDescription')}</p>
              <Link href="/shop" onClick={closeCart}>
                <Button variant="outline">{t('goToShop')}</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-bg-soft rounded-[--radius-brand] border border-border"
                >
                  <div className="w-16 h-16 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-brand-blue">GS1</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-text-primary truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm font-semibold text-brand-blue mt-1">
                      {formatPrice(item.price, item.currency)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-border hover:bg-bg-card transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-border hover:bg-bg-card transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ms-auto p-1.5 text-text-muted hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium text-text-secondary">{t('subtotal')}</span>
              <span className="text-lg font-bold text-text-primary">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <Link href="/checkout" onClick={closeCart} className="block">
              <Button fullWidth size="lg">
                {t('checkout')}
              </Button>
            </Link>
            <Link href="/cart" onClick={closeCart} className="block">
              <Button variant="ghost" fullWidth>
                {t('continueShopping')}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
