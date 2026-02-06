import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { ArticleMeta, ArticleCategory } from '@/types';

const articlesDirectory = path.join(process.cwd(), 'content', 'articles');

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(articlesDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(articlesDirectory);
  const articles = fileNames
    .filter((name) => name.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        description: data.description || '',
        titleEn: data.titleEn,
        descriptionEn: data.descriptionEn,
        category: (data.category || 'basics') as ArticleCategory,
        readingTime: data.readingTime || 5,
        publishedAt: data.publishedAt || new Date().toISOString(),
        updatedAt: data.updatedAt,
        medicalReview: data.medicalReview || false,
        featured: data.featured || false,
        image: data.image,
        tags: data.tags || [],
      } as ArticleMeta;
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

  return articles;
}

export function getArticleBySlug(slug: string): { meta: ArticleMeta; content: string } | null {
  const fullPath = path.join(articlesDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const meta: ArticleMeta = {
    slug,
    title: data.title || '',
    description: data.description || '',
    titleEn: data.titleEn,
    descriptionEn: data.descriptionEn,
    category: (data.category || 'basics') as ArticleCategory,
    readingTime: data.readingTime || 5,
    publishedAt: data.publishedAt || new Date().toISOString(),
    updatedAt: data.updatedAt,
    medicalReview: data.medicalReview || false,
    featured: data.featured || false,
    image: data.image,
    tags: data.tags || [],
  };

  return { meta, content };
}

export function getArticlesByCategory(category: ArticleCategory): ArticleMeta[] {
  return getAllArticles().filter((article) => article.category === category);
}

export function getRelatedArticles(
  currentSlug: string,
  category: ArticleCategory,
  limit: number = 3
): ArticleMeta[] {
  return getAllArticles()
    .filter((article) => article.slug !== currentSlug && article.category === category)
    .slice(0, limit);
}

export function getFeaturedArticles(limit: number = 3): ArticleMeta[] {
  const all = getAllArticles();
  const featured = all.filter((a) => a.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return all.slice(0, limit);
}

export function getCategoryCount(): Record<string, number> {
  const articles = getAllArticles();
  const counts: Record<string, number> = {};
  articles.forEach((article) => {
    counts[article.category] = (counts[article.category] || 0) + 1;
  });
  return counts;
}
