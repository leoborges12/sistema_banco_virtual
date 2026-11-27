import type { News, NewsStatus } from './types';

export type LegacyAdminStatus = 'Rascunho' | 'Em revisão' | 'Publicado';

export interface LegacyAdminNews {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  status: LegacyAdminStatus;
  responsible: string;
  publishDate: string;
  updatedAt: string;
}

export interface LegacyPublicNews {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image?: string;
  category: string;
  content?: string;
  author?: string;
}

export interface LegacyHomeNews {
  id?: string;
  title: string;
  excerpt: string;
  date: string;
  badge: string;
  image?: string;
  content?: string;
  author?: string;
}

export function adaptLegacyAdminNews(item: LegacyAdminNews): News {
  const status = adaptLegacyAdminStatus(item.status);
  const publishDate = normalizeDate(item.publishDate);
  const updatedAt = normalizeDate(item.updatedAt);

  return {
    id: item.id,
    slug: createNewsSlug(item.title, item.id),
    title: item.title,
    summary: item.summary,
    content: item.content,
    category: item.category,
    author: item.responsible,
    image: null,
    status,
    featured: false,
    createdAt: publishDate ?? updatedAt ?? '',
    updatedAt: updatedAt ?? publishDate ?? '',
    publishedAt: status === 'published' ? publishDate : null,
  };
}

export function adaptLegacyPublicNews(item: LegacyPublicNews): News {
  const publishedAt = normalizeDate(item.date);

  return {
    id: item.id,
    slug: createNewsSlug(item.title, item.id),
    title: item.title,
    summary: item.excerpt,
    content: item.content ?? '',
    category: item.category,
    author: item.author ?? '',
    image: item.image ?? null,
    status: 'published',
    featured: false,
    createdAt: publishedAt ?? '',
    updatedAt: publishedAt ?? '',
    publishedAt,
  };
}

export function adaptLegacyHomeNews(item: LegacyHomeNews): News {
  const id = item.id ?? createNewsSlug(item.title);
  const news = adaptLegacyPublicNews({
    id,
    title: item.title,
    excerpt: item.excerpt,
    date: item.date,
    image: item.image,
    category: item.badge,
    content: item.content,
    author: item.author,
  });

  return { ...news, featured: true };
}

export function adaptLegacyAdminStatus(status: LegacyAdminStatus): NewsStatus {
  if (status === 'Publicado') return 'published';

  // "Em revisão" permanece não público durante a migração para evitar uma
  // publicação acidental de conteúdo que ainda aguardava aprovação.
  return 'draft';
}

export function createNewsSlug(title: string, suffix?: string): string {
  const base = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!suffix) return base;

  const normalizedSuffix = suffix
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalizedSuffix ? `${base}-${normalizedSuffix}` : base;
}

function normalizeDate(value: string): string | null {
  const trimmedValue = value.trim();
  if (!trimmedValue) return null;

  const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmedValue);
  if (isoDate) {
    const [, year, month, day] = isoDate;
    return toIsoDate(year, month, day);
  }

  const brazilianDate = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+às\s+(\d{2}):(\d{2}))?$/.exec(
    trimmedValue,
  );
  if (!brazilianDate) return null;

  const [, day, month, year, hour = '00', minute = '00'] = brazilianDate;
  return toIsoDate(year, month, day, hour, minute);
}

function toIsoDate(
  year: string,
  month: string,
  day: string,
  hour = '00',
  minute = '00',
): string | null {
  const date = new Date(`${year}-${month}-${day}T${hour}:${minute}:00-03:00`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
