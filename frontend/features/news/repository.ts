import type { News, NewsCreateInput, NewsStatus, NewsUpdateInput } from './types';

export interface NewsPageRequest {
  cursor?: string;
  limit: number;
}

export interface PublishedNewsQuery extends NewsPageRequest {
  category?: string;
}

export interface AdminNewsQuery extends NewsPageRequest {
  query?: string;
  status?: NewsStatus;
}

export interface NewsPage {
  items: News[];
  nextCursor: string | null;
}

export interface NewsRepository {
  listPublished(query: PublishedNewsQuery): Promise<NewsPage>;
  findById(id: string): Promise<News | null>;
  findPublishedBySlug(slug: string): Promise<News | null>;
  listAdmin(query: AdminNewsQuery): Promise<NewsPage>;
  create(input: NewsCreateInput): Promise<News>;
  update(id: string, input: NewsUpdateInput): Promise<News | null>;
  softDelete(id: string): Promise<boolean>;
  listHighlights(limit: number): Promise<News[]>;
}
