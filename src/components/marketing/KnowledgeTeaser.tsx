'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { BookOpen, Brain, TrendingUp } from 'lucide-react';

const teaserArticles = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    slug: 'what-is-cgm',
    titleHe: 'מהו CGM ואיך הוא עובד?',
    titleEn: 'What is CGM and How Does It Work?',
    descHe: 'מדריך מקיף להבנת מערכת ניטור הגלוקוז הרציף – הטכנולוגיה, היתרונות, ולמי זה מתאים.',
    descEn: 'A comprehensive guide to understanding continuous glucose monitoring – the technology, benefits, and who it is for.',
    category: 'basics',
    readTime: 5,
  },
  {
    icon: <Brain className="w-6 h-6" />,
    slug: 'understanding-glucose-levels',
    titleHe: 'הבנת רמות הגלוקוז בדם',
    titleEn: 'Understanding Blood Glucose Levels',
    descHe: 'למדו מהן רמות גלוקוז תקינות, מה המשמעות של ערכים גבוהים או נמוכים, ואיך לשמור על איזון.',
    descEn: 'Learn what normal glucose levels are, what high or low values mean, and how to maintain balance.',
    category: 'basics',
    readTime: 4,
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    slug: 'cgm-for-athletes',
    titleHe: 'CGM לספורטאים ופעילים',
    titleEn: 'CGM for Athletes and Active People',
    descHe: 'כיצד ניטור גלוקוז רציף יכול לשפר ביצועים ספורטיביים ולייעל את האימונים שלכם.',
    descEn: 'How continuous glucose monitoring can improve athletic performance and optimize your training.',
    category: 'performance',
    readTime: 6,
  },
];

export function KnowledgeTeaser() {
  const t = useTranslations('knowledgeTeaser');
  const kt = useTranslations('knowledge');
  const locale = useLocale();
  const isHebrew = locale === 'he';

  return (
    <Section>
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teaserArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/knowledge/${article.slug}`}
              className="group bg-bg-card rounded-[--radius-brand] border border-border p-6 hover:shadow-[--shadow-card-hover] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {article.icon}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-bg-soft text-text-muted">
                  {kt(`categories.${article.category}`)}
                </span>
                <span className="text-xs text-text-muted">
                  {article.readTime} {kt('readingTime')}
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2 group-hover:text-brand-blue transition-colors">
                {isHebrew ? article.titleHe : article.titleEn}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {isHebrew ? article.descHe : article.descEn}
              </p>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/knowledge">
            <Button variant="outline">{t('cta')}</Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
