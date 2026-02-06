import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/ui/Section';
import { ArticleCard } from '@/components/content/ArticleCard';
import { getAllArticles, getCategoryCount } from '@/lib/articles';
import { Link } from '@/i18n/navigation';
import { BookOpen, Heart, TrendingUp, Package, FlaskConical } from 'lucide-react';
import type { Metadata } from 'next';
import type { ArticleCategory } from '@/types';

export const metadata: Metadata = {
  title: 'מרכז הידע | SIBIONICS',
  description: 'מאמרים מקצועיים, מחקרים ומדריכים לעולם ניטור הגלוקוז – מושגי יסוד, סוכרת, ביצועים, מוצר ומחקר.',
  openGraph: {
    title: 'מרכז הידע | SIBIONICS',
    description: 'מאמרים מקצועיים, מחקרים ומדריכים לעולם ניטור הגלוקוז.',
  },
};

const categoryIcons: Record<ArticleCategory, React.ReactNode> = {
  basics: <BookOpen className="w-6 h-6" />,
  diabetes: <Heart className="w-6 h-6" />,
  performance: <TrendingUp className="w-6 h-6" />,
  product: <Package className="w-6 h-6" />,
  research: <FlaskConical className="w-6 h-6" />,
};

const categories: ArticleCategory[] = ['basics', 'diabetes', 'performance', 'product', 'research'];

export default async function KnowledgePage() {
  const t = await getTranslations('knowledge');
  const articles = getAllArticles();
  const counts = getCategoryCount();

  return (
    <>
      {/* Header */}
      <Section>
        <Container size="md">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Categories */}
      <Section background="soft">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/knowledge?category=${cat}`}
                className="flex flex-col items-center gap-3 p-5 bg-bg-card rounded-[--radius-brand] border border-border hover:shadow-[--shadow-card-hover] hover:-translate-y-0.5 transition-all duration-200 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                  {categoryIcons[cat]}
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary text-sm">
                    {t(`categories.${cat}`)}
                  </h3>
                  <p className="text-xs text-text-muted mt-1">
                    {counts[cat] || 0} {t('articlesCount')}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Articles grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                categoryLabel={t(`categories.${article.category}`)}
                readingTimeLabel={t('readingTime')}
                medicalReviewLabel={t('medicalReview')}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
