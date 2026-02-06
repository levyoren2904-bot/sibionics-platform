'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, Clock, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log('Contact form submitted:', data);
    setSubmitted(true);
  };

  return (
    <>
      <Section>
        <Container size="md">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      <Section background="soft">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-bg-card rounded-[--radius-brand] border border-border p-6 md:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-brand-mint mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-text-primary mb-2">
                      {t('form.success')}
                    </h2>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          {t('form.firstName')}
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          required
                          className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          {t('form.lastName')}
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          required
                          className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          {t('form.email')}
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          {t('form.phone')}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        {t('form.subject')}
                      </label>
                      <select
                        name="subject"
                        required
                        className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                      >
                        <option value="general">{t('form.subjectOptions.general')}</option>
                        <option value="support">{t('form.subjectOptions.support')}</option>
                        <option value="order">{t('form.subjectOptions.order')}</option>
                        <option value="partnership">{t('form.subjectOptions.partnership')}</option>
                        <option value="other">{t('form.subjectOptions.other')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        {t('form.message')}
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-[--radius-brand] border border-border bg-bg text-text-primary placeholder:text-text-muted focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      fullWidth
                      icon={<Send className="w-5 h-5" />}
                    >
                      {t('form.submit')}
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="bg-bg-card rounded-[--radius-brand] border border-border p-6 md:p-8">
                <h2 className="text-lg font-bold text-text-primary mb-6">
                  {t('info.title')}
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {t('form.email')}
                      </p>
                      <p className="text-sm text-text-secondary">{t('info.email')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{t('form.phone')}</p>
                      <p className="text-sm text-text-secondary">{t('info.phone')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">שעות פעילות</p>
                      <p className="text-sm text-text-secondary">{t('info.hours')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">כתובת</p>
                      <p className="text-sm text-text-secondary">{t('info.address')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
