import type { News, NewsStatus } from './types';

export type ApiErrorCode =
  | 'BAD_REQUEST'
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'VALIDATION_ERROR'
  | 'RATE_LIMITED'
  | 'INTERNAL_ERROR'
  | 'SERVICE_UNAVAILABLE';

export interface ApiSuccessResponse<T> {
  data: T;
  meta?: CursorPaginationMeta;
}

export interface ApiErrorResponse {
  error: {
    code: ApiErrorCode;
    message: string;
    fields?: Record<string, string[]>;
    requestId?: string;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface CursorPaginationParams {
  cursor?: string;
  limit?: number;
}

export interface CursorPaginationMeta {
  nextCursor: string | null;
}

export interface PublicNewsFilters extends CursorPaginationParams {
  category?: string;
}

export interface AdminNewsFilters extends CursorPaginationParams {
  query?: string;
  status?: NewsStatus;
}

export interface CreateNewsRequest {
  slug?: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  image: string | null;
  status: NewsStatus;
  featured: boolean;
  publishedAt: string | null;
}

export interface UpdateNewsRequest extends Partial<CreateNewsRequest> {
  version?: number;
}

export interface ChangeNewsStatusRequest {
  status: NewsStatus;
  version?: number;
}

export interface SetNewsFeaturedRequest {
  featured: boolean;
  version?: number;
}

export type NewsResponse = ApiResponse<News>;
export type NewsListResponse = ApiResponse<News[]>;
