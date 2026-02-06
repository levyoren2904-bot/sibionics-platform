'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCart } from '@/context/CartContext';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import {
  User,
  Truck,
  CreditCard,
  CheckCircle,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react';
import { formatPrice, cn } from '@/lib/utils';
import type { CheckoutStep } from '@/types';

const steps: { key: CheckoutStep; icon: React.ReactNode }[] = [
  { key: 'info', icon: <User className="w-5 h-5" /> },
  { key: 'shipping', icon: <Truck className="w-5 h-5" /> },
  { key: 'payment', icon: <CreditCard className="w-5 h-5" /> },
  { key: 'confirmation', icon: <CheckCircle className="w-5 h-5" /> },
];

export default function CheckoutPage() {
  const t = useTranslations('checkout');
  const { items, totalPrice, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('info');
  const [shippingMethod, setShippingMethod] = useState('standard');

  const shippingCost = shippingMethod === 'express' ? 29 : 0;
  const finalTotal = totalPrice + shippingCost;

  const stepIndex = steps.findIndex((s) => s.key === currentStep);

  const goNext = () => {
    const next = stepIndex + 1;
    if (next < steps.length) {
      setCurrentStep(steps[next].key);
    }
  };

  const goBack = () => {
    const prev = stepIndex - 1;
    if (prev >= 0) {
      setCurrentStep(steps[prev].key);
    }
  };

  const handleConfirm = () => {
    setCurrentStep('confirmation');
    clearCart();
  };

  if (items.length === 0 && currentStep !== 'confirmation') {
    return (
      <div className="py-24">
        <Container size="sm">
          <div className="text-center">
            <ShoppingBag className="w-20 h-20 text-text-muted mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-text-primary mb-3">
              העגלה ריקה
            </h1>
            <p className="text-text-secondary mb-8">הוסיפו מוצרים לעגלה לפני המעבר לתשלום.</p>
            <Link href="/shop">
              <Button size="lg">לחנות</Button>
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

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((step, index) => (
            <div key={step.key} className="flex items-center">
              <div
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors',
                  index <= stepIndex
                    ? 'bg-brand-blue text-white'
                    : 'bg-bg-soft text-text-muted border border-border'
                )}
              >
                {step.icon}
                <span className="hidden sm:inline">{t(`steps.${step.key}`)}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-8 h-0.5 mx-1',
                    index < stepIndex ? 'bg-brand-blue' : 'bg-border'
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="bg-bg-card rounded-[--radius-brand] border border-border p-6 md:p-8">
              {/* Step: Info */}
              {currentStep === 'info' && (
                <div>
                  <h2 className="text-xl font-bold text-text-primary mb-6">
                    {t('info.title')}
                  </h2>
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField label={t('info.firstName')} name="firstName" required />
                      <InputField label={t('info.lastName')} name="lastName" required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField label={t('info.email')} name="email" type="email" required />
                      <InputField label={t('info.phone')} name="phone" type="tel" />
                    </div>
                    <InputField label={t('info.address')} name="address" required />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <InputField label={t('info.city')} name="city" required />
                      <InputField label={t('info.zipCode')} name="zipCode" />
                    </div>
                    <Button
                      onClick={goNext}
                      size="lg"
                      fullWidth
                      icon={<ArrowLeft className="w-5 h-5 ltr:rotate-180" />}
                      iconPosition="end"
                    >
                      {t('info.continue')}
                    </Button>
                  </div>
                </div>
              )}

              {/* Step: Shipping */}
              {currentStep === 'shipping' && (
                <div>
                  <h2 className="text-xl font-bold text-text-primary mb-6">
                    {t('shipping.title')}
                  </h2>
                  <div className="space-y-4 mb-6">
                    <label
                      className={cn(
                        'flex items-center justify-between p-4 rounded-[--radius-brand] border-2 cursor-pointer transition-colors',
                        shippingMethod === 'standard'
                          ? 'border-brand-blue bg-brand-blue/5'
                          : 'border-border hover:border-brand-blue/50'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="standard"
                          checked={shippingMethod === 'standard'}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="text-brand-blue"
                        />
                        <span className="font-medium text-text-primary">{t('shipping.standard')}</span>
                      </div>
                      <span className="font-semibold text-brand-mint">{t('shipping.standardPrice')}</span>
                    </label>
                    <label
                      className={cn(
                        'flex items-center justify-between p-4 rounded-[--radius-brand] border-2 cursor-pointer transition-colors',
                        shippingMethod === 'express'
                          ? 'border-brand-blue bg-brand-blue/5'
                          : 'border-border hover:border-brand-blue/50'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="express"
                          checked={shippingMethod === 'express'}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="text-brand-blue"
                        />
                        <span className="font-medium text-text-primary">{t('shipping.express')}</span>
                      </div>
                      <span className="font-semibold text-text-primary">{t('shipping.expressPrice')}</span>
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" onClick={goBack}>
                      {t('shipping.back')}
                    </Button>
                    <Button
                      onClick={goNext}
                      size="lg"
                      className="flex-1"
                      icon={<ArrowLeft className="w-5 h-5 ltr:rotate-180" />}
                      iconPosition="end"
                    >
                      {t('shipping.continue')}
                    </Button>
                  </div>
                </div>
              )}

              {/* Step: Payment */}
              {currentStep === 'payment' && (
                <div>
                  <h2 className="text-xl font-bold text-text-primary mb-6">
                    {t('payment.title')}
                  </h2>
                  <div className="space-y-5 mb-6">
                    <InputField label={t('payment.cardNumber')} name="cardNumber" placeholder="0000 0000 0000 0000" />
                    <div className="grid grid-cols-2 gap-5">
                      <InputField label={t('payment.cardExpiry')} name="cardExpiry" placeholder="MM/YY" />
                      <InputField label={t('payment.cardCvc')} name="cardCvc" placeholder="123" />
                    </div>
                    <InputField label={t('payment.cardName')} name="cardName" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted mb-6">
                    <Lock className="w-4 h-4" />
                    {t('payment.secure')}
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" onClick={goBack}>
                      {t('payment.back')}
                    </Button>
                    <Button
                      onClick={handleConfirm}
                      size="lg"
                      className="flex-1"
                    >
                      {t('payment.pay')} – {formatPrice(finalTotal)}
                    </Button>
                  </div>
                </div>
              )}

              {/* Step: Confirmation */}
              {currentStep === 'confirmation' && (
                <div className="text-center py-8">
                  <CheckCircle className="w-20 h-20 text-brand-mint mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-text-primary mb-2">
                    {t('confirmation.title')}
                  </h2>
                  <p className="text-text-secondary mb-6">{t('confirmation.subtitle')}</p>
                  <div className="bg-bg-soft rounded-[--radius-brand] border border-border p-6 mb-6 inline-block">
                    <p className="text-sm text-text-muted mb-1">{t('confirmation.orderNumber')}</p>
                    <p className="text-2xl font-bold font-mono text-brand-blue">
                      SIB-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary mb-8">
                    {t('confirmation.emailSent')}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/">
                      <Button variant="outline">{t('confirmation.backToHome')}</Button>
                    </Link>
                    <Link href="/shop">
                      <Button>{t('confirmation.continueShopping')}</Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          {currentStep !== 'confirmation' && (
            <div>
              <div className="bg-bg-card rounded-[--radius-brand] border border-border p-6 sticky top-24">
                <h3 className="font-bold text-text-primary mb-4">{t('orderSummary')}</h3>
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-text-secondary">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-text-primary">
                        {formatPrice(item.price * item.quantity, item.currency)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">משלוח</span>
                    <span className="font-medium text-text-primary">
                      {shippingCost === 0 ? 'חינם' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-bold text-text-primary">סה״כ</span>
                    <span className="text-xl font-bold text-brand-blue">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

function InputField({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-2">
        {label}
        {required && <span className="text-red-400 ms-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
      />
    </div>
  );
}
