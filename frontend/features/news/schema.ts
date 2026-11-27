import { NEWS_STATUSES, type News, type NewsStatus } from './types';

export const NEWS_STATUS_LABELS: Record<NewsStatus, string> = {
  draft: 'Rascunho',
  published: 'Publicada',
  archived: 'Arquivada',
};

export type NewsField = keyof News;

export interface NewsValidationIssue {
  field: NewsField;
  message: string;
}

export function isNewsStatus(value: unknown): value is NewsStatus {
  return (
    typeof value === 'string' &&
    NEWS_STATUSES.some((status) => status === value)
  );
}

export function validateNews(news: News): NewsValidationIssue[] {
  const issues: NewsValidationIssue[] = [];

  requireText(issues, 'id', news.id);
  requireText(issues, 'slug', news.slug);
  requireText(issues, 'title', news.title);
  requireText(issues, 'summary', news.summary);
  requireText(issues, 'content', news.content);
  requireText(issues, 'category', news.category);
  requireText(issues, 'author', news.author);
  requireIsoDate(issues, 'createdAt', news.createdAt);
  requireIsoDate(issues, 'updatedAt', news.updatedAt);

  if (!isNewsStatus(news.status)) {
    issues.push({ field: 'status', message: 'Status de notícia inválido.' });
  }

  if (news.status === 'published') {
    if (!news.publishedAt) {
      issues.push({
        field: 'publishedAt',
        message: 'Notícias publicadas precisam de uma data de publicação.',
      });
    } else {
      requireIsoDate(issues, 'publishedAt', news.publishedAt);
    }
  } else if (news.publishedAt) {
    requireIsoDate(issues, 'publishedAt', news.publishedAt);
  }

  if (news.image && !isSupportedImageReference(news.image)) {
    issues.push({
      field: 'image',
      message: 'A imagem deve usar caminho local ou URL HTTP segura.',
    });
  }

  return issues;
}

export function isValidNews(news: News): boolean {
  return validateNews(news).length === 0;
}

function requireText(
  issues: NewsValidationIssue[],
  field: NewsField,
  value: string,
) {
  if (!value.trim()) {
    issues.push({ field, message: 'Campo obrigatório.' });
  }
}

function requireIsoDate(
  issues: NewsValidationIssue[],
  field: 'createdAt' | 'updatedAt' | 'publishedAt',
  value: string,
) {
  if (!value || Number.isNaN(Date.parse(value))) {
    issues.push({ field, message: 'Data inválida.' });
  }
}

function isSupportedImageReference(value: string): boolean {
  if (value.startsWith('/')) return true;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
