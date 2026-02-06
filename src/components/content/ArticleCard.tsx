import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { Clock, CheckCircle } from 'lucide-react';
import type { ArticleMeta } from '@/types';
import { useLocale } from 'next-intl';

interface ArticleCardProps {
  article: ArticleMeta;
  categoryLabel: string;
  readingTimeLabel: string;
  medicalReviewLabel: string;
}

export function ArticleCard({
  article,
  categoryLabel,
  readingTimeLabel,
  medicalReviewLabel,
}: ArticleCardProps) {
  const locale = useLocale();
  const isHebrew = locale === 'he';
  const title = isHebrew ? article.title : article.titleEn ?? article.title;
  const description = isHebrew
    ? article.description
    : article.descriptionEn ?? article.description;

  return (
    <Link
      href={`/knowledge/${article.slug}`}
      className="group bg-bg-card rounded-[--radius-brand] border border-border overflow-hidden hover:shadow-[--shadow-card-hover] hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-brand-blue/5 to-brand-mint/5 flex items-center justify-center">
        <span className="text-4xl">📄</span>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="blue">{categoryLabel}</Badge>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <Clock className="w-3 h-3" />
            {article.readingTime} {readingTimeLabel}
          </span>
          {article.medicalReview && (
            <span className="flex items-center gap-1 text-xs text-brand-mint">
              <CheckCircle className="w-3 h-3" />
              {medicalReviewLabel}
            </span>
          )}
        </div>
        <h3 className="font-semibold text-text-primary group-hover:text-brand-blue transition-colors mb-2">
          {title}
        </h3>
        <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}
