import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { ArticleCard } from '@/components/content/ArticleCard';
import { InsightBox } from '@/components/content/InsightBox';
import { TipBox } from '@/components/content/TipBox';
import { MedicalDisclaimer } from '@/components/content/MedicalDisclaimer';
import { InlineProductCTA } from '@/components/content/InlineProductCTA';
import { getArticleBySlug, getRelatedArticles, getAllArticles } from '@/lib/articles';
import { Link } from '@/i18n/navigation';
import { Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';

const mdxComponents = {
  InsightBox,
  TipBox,
  MedicalDisclaimer,
  InlineProductCTA,
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-6 mt-8" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-bold text-text-primary mb-4 mt-10" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-semibold text-text-primary mb-3 mt-8" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-text-secondary leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-inside space-y-2 mb-4 text-text-secondary ps-4" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-text-secondary ps-4" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-text-primary" {...props} />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse" {...props} />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="text-start p-3 bg-bg-soft border border-border font-semibold text-text-primary text-sm" {...props} />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="p-3 border border-border text-text-secondary text-sm" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-s-4 border-brand-blue ps-4 my-6 text-text-secondary italic" {...props} />
  ),
};

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.meta.title} | SIBIONICS`,
    description: article.meta.description,
    openGraph: {
      title: article.meta.title,
      description: article.meta.description,
      type: 'article',
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const t = await getTranslations('knowledge');
  const related = getRelatedArticles(slug, article.meta.category);

  return (
    <>
      <article className="py-8 md:py-12">
        <Container size="md">
          {/* Back link */}
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-brand-blue transition-colors mb-8"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            {t('backToHub')}
          </Link>

          {/* Article header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="blue">
                {t(`categories.${article.meta.category}`)}
              </Badge>
              <span className="flex items-center gap-1 text-sm text-text-muted">
                <Clock className="w-4 h-4" />
                {article.meta.readingTime} {t('readingTime')}
              </span>
              {article.meta.medicalReview && (
                <span className="flex items-center gap-1 text-sm text-brand-mint">
                  <CheckCircle className="w-4 h-4" />
                  {t('medicalReview')}
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {article.meta.title}
            </h1>
            <p className="text-lg text-text-secondary">
              {article.meta.description}
            </p>
            <div className="mt-4 text-sm text-text-muted">
              {formatDate(article.meta.publishedAt)}
            </div>
          </header>

          {/* Article content */}
          <div className="prose-custom">
            <MDXRemote
              source={article.content}
              components={mdxComponents}
            />
          </div>
        </Container>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-12 bg-bg-soft border-t border-border">
          <Container>
            <h2 className="text-2xl font-bold text-text-primary mb-8">
              {t('relatedArticles')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((relArticle) => (
                <ArticleCard
                  key={relArticle.slug}
                  article={relArticle}
                  categoryLabel={t(`categories.${relArticle.category}`)}
                  readingTimeLabel={t('readingTime')}
                  medicalReviewLabel={t('medicalReview')}
                />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
