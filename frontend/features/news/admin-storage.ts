import {
  adaptLegacyAdminNews,
  type LegacyAdminNews,
  type LegacyAdminStatus,
} from './adapters';
import { isNewsStatus } from './schema';
import type { News } from './types';

export const ADMIN_NEWS_STORAGE_KEY = 'portal-saude-admin-news-v1';

export interface AdminNewsStorageSnapshot {
  news: News[];
  migrated: boolean;
}

export function deserializeAdminNews(
  serialized: string,
): AdminNewsStorageSnapshot | null {
  try {
    const value: unknown = JSON.parse(serialized);
    if (!Array.isArray(value)) return null;

    const news: News[] = [];
    let migrated = false;

    for (const item of value) {
      const normalized = normalizeStoredNews(item);
      if (!normalized) return null;
      news.push(normalized.news);
      migrated ||= normalized.migrated;
    }

    return { news, migrated };
  } catch {
    return null;
  }
}

export function serializeAdminNews(news: readonly News[]): string {
  return JSON.stringify(news);
}

function normalizeStoredNews(
  value: unknown,
): { news: News; migrated: boolean } | null {
  if (!isRecord(value)) return null;

  if (isNewsStatus(value.status)) {
    const news = readCurrentNews(value);
    if (!news) return null;

    const featured = news.status === 'published' && news.featured;
    return {
      news: featured === news.featured ? news : { ...news, featured },
      migrated: featured !== news.featured,
    };
  }

  if (!isLegacyStatus(value.status)) return null;
  const legacyNews = readLegacyNews(value);
  if (!legacyNews) return null;

  const news = adaptLegacyAdminNews(legacyNews);
  const legacyFeatured = value.featured === true;

  return {
    news: {
      ...news,
      featured: news.status === 'published' && legacyFeatured,
    },
    migrated: true,
  };
}

function readCurrentNews(value: Record<string, unknown>): News | null {
  const requiredFields = [
    'id',
    'slug',
    'title',
    'summary',
    'content',
    'category',
    'author',
    'createdAt',
    'updatedAt',
  ] as const;

  if (!requiredFields.every((field) => typeof value[field] === 'string')) {
    return null;
  }
  if (!isNewsStatus(value.status)) return null;
  if (value.image !== null && typeof value.image !== 'string') return null;
  if (value.publishedAt !== null && typeof value.publishedAt !== 'string') {
    return null;
  }

  return {
    id: value.id as string,
    slug: value.slug as string,
    title: value.title as string,
    summary: value.summary as string,
    content: value.content as string,
    category: value.category as string,
    author: value.author as string,
    image: value.image as string | null,
    status: value.status,
    featured: value.featured === true,
    createdAt: value.createdAt as string,
    updatedAt: value.updatedAt as string,
    publishedAt: value.publishedAt as string | null,
  };
}

function readLegacyNews(value: Record<string, unknown>): LegacyAdminNews | null {
  const fields = [
    'id',
    'title',
    'summary',
    'content',
    'category',
    'responsible',
    'publishDate',
    'updatedAt',
  ] as const;

  if (!fields.every((field) => typeof value[field] === 'string')) return null;
  if (!isLegacyStatus(value.status)) return null;

  return {
    id: value.id as string,
    title: value.title as string,
    summary: value.summary as string,
    content: value.content as string,
    category: value.category as string,
    status: value.status,
    responsible: value.responsible as string,
    publishDate: value.publishDate as string,
    updatedAt: value.updatedAt as string,
  };
}

function isLegacyStatus(value: unknown): value is LegacyAdminStatus {
  return value === 'Rascunho' || value === 'Em revisão' || value === 'Publicado';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
