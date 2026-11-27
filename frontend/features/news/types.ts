export const NEWS_STATUSES = ['draft', 'published', 'archived'] as const;

export type NewsStatus = (typeof NEWS_STATUSES)[number];

export interface News {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  image: string | null;
  status: NewsStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export type NewsCreateInput = Omit<News, 'id' | 'createdAt' | 'updatedAt'>;

export type NewsUpdateInput = Partial<
  Omit<News, 'id' | 'createdAt' | 'updatedAt'>
>;
