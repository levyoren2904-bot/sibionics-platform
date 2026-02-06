'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Activity, ShoppingCart } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  currency?: string;
  href: string;
  inStock?: boolean;
  badge?: string;
}

export function ProductCard({
  id,
  name,
  description,
  price,
  currency = '₪',
  href,
  inStock = true,
  badge,
}: ProductCardProps) {
  const t = useTranslations('shop');
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id,
      name,
      price,
      image: '/images/gs1.png',
      currency,
    });
  };

  return (
    <Link
      href={href}
      className="group bg-bg-card rounded-[--radius-brand] border border-border overflow-hidden hover:shadow-[--shadow-card-hover] hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gradient-to-br from-brand-blue/5 to-brand-mint/5 flex items-center justify-center">
        <Activity className="w-20 h-20 text-brand-blue/40 group-hover:text-brand-blue/60 transition-colors" />
        {badge && (
          <div className="absolute top-3 start-3">
            <Badge variant="blue">{badge}</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-text-primary group-hover:text-brand-blue transition-colors mb-1">
          {name}
        </h3>
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-brand-blue">
            {formatPrice(price, currency)}
          </span>
          {inStock ? (
            <Button
              size="sm"
              onClick={handleAddToCart}
              icon={<ShoppingCart className="w-4 h-4" />}
            >
              {t('addToCart')}
            </Button>
          ) : (
            <span className="text-sm text-text-muted font-medium">
              {t('outOfStock')}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
