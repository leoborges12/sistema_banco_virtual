import { validateNews, type NewsValidationIssue } from './schema';
import type { News, NewsStatus } from './types';

export type NewsDomainErrorCode =
  | 'INVALID_STATUS_TRANSITION'
  | 'NEWS_NOT_PUBLISHABLE'
  | 'INVALID_DATE';

export class NewsDomainError extends Error {
  readonly code: NewsDomainErrorCode;
  readonly issues: NewsValidationIssue[];

  constructor(
    code: NewsDomainErrorCode,
    message: string,
    issues: NewsValidationIssue[] = [],
  ) {
    super(message);
    this.name = 'NewsDomainError';
    this.code = code;
    this.issues = issues;
  }
}

const ALLOWED_STATUS_TRANSITIONS: Record<NewsStatus, readonly NewsStatus[]> = {
  draft: ['published', 'archived'],
  published: ['archived'],
  archived: ['draft'],
};

export type NewsStatusTotals = Record<NewsStatus, number>;

export function countNewsByStatus(news: readonly News[]): NewsStatusTotals {
  return news.reduce<NewsStatusTotals>(
    (totals, item) => ({
      ...totals,
      [item.status]: totals[item.status] + 1,
    }),
    { draft: 0, published: 0, archived: 0 },
  );
}

export function canTransitionNewsStatus(
  currentStatus: NewsStatus,
  nextStatus: NewsStatus,
): boolean {
  if (currentStatus === nextStatus) return true;
  return ALLOWED_STATUS_TRANSITIONS[currentStatus].includes(nextStatus);
}

export function getPublicationIssues(news: News): NewsValidationIssue[] {
  return validateNews(news);
}

export function transitionNewsStatus(
  news: News,
  nextStatus: NewsStatus,
  changedAt: string,
): News {
  if (news.status === nextStatus) return news;

  if (!canTransitionNewsStatus(news.status, nextStatus)) {
    throw new NewsDomainError(
      'INVALID_STATUS_TRANSITION',
      `Transição de ${news.status} para ${nextStatus} não permitida.`,
    );
  }

  if (Number.isNaN(Date.parse(changedAt))) {
    throw new NewsDomainError('INVALID_DATE', 'Data de alteração inválida.');
  }

  const candidate: News = {
    ...news,
    status: nextStatus,
    featured: nextStatus === 'published' ? news.featured : false,
    updatedAt: changedAt,
    publishedAt:
      nextStatus === 'published' ? (news.publishedAt ?? changedAt) : news.publishedAt,
  };

  const issues = validateNews(candidate);
  if (nextStatus === 'published' && issues.length > 0) {
    throw new NewsDomainError(
      'NEWS_NOT_PUBLISHABLE',
      'A notícia não possui todos os dados necessários para publicação.',
      issues,
    );
  }

  return candidate;
}

export function setNewsFeatured(
  news: News,
  featured: boolean,
  changedAt: string,
): News {
  if (Number.isNaN(Date.parse(changedAt))) {
    throw new NewsDomainError('INVALID_DATE', 'Data de alteração inválida.');
  }

  return {
    ...news,
    featured: news.status === 'published' && featured,
    updatedAt: changedAt,
  };
}

export function isPublicNews(news: News): boolean {
  return news.status === 'published' && validateNews(news).length === 0;
}

export function listPublicNews(news: readonly News[]): News[] {
  return sortNewsByPublicationDate(news.filter(isPublicNews));
}

export function sortNewsByPublicationDate(news: readonly News[]): News[] {
  return [...news].sort((left, right) => {
    const dateDifference = dateValue(right.publishedAt) - dateValue(left.publishedAt);
    if (dateDifference !== 0) return dateDifference;
    return right.id.localeCompare(left.id);
  });
}

export function selectNewsHighlights(
  news: readonly News[],
  limit: number,
): News[] {
  if (!Number.isInteger(limit) || limit <= 0) return [];

  const uniqueNews = removeDuplicateNews(listPublicNews(news));
  const manualHighlights = uniqueNews.filter((item) => item.featured);
  const recentNews = uniqueNews.filter((item) => !item.featured);

  return [...manualHighlights, ...recentNews].slice(0, limit);
}

function removeDuplicateNews(news: readonly News[]): News[] {
  const ids = new Set<string>();
  const slugs = new Set<string>();

  return news.filter((item) => {
    if (ids.has(item.id) || slugs.has(item.slug)) return false;
    ids.add(item.id);
    slugs.add(item.slug);
    return true;
  });
}

function dateValue(value: string | null): number {
  if (!value) return Number.NEGATIVE_INFINITY;
  const date = Date.parse(value);
  return Number.isNaN(date) ? Number.NEGATIVE_INFINITY : date;
}
