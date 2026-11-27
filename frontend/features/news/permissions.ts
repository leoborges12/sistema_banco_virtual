export const NEWS_PERMISSIONS = [
  'news.read_admin',
  'news.create',
  'news.edit_own',
  'news.edit_all',
  'news.publish',
  'news.archive',
  'news.delete',
  'news.feature',
  'news.upload_image',
] as const;

export type NewsPermission = (typeof NEWS_PERMISSIONS)[number];

export type NewsActorKind = 'administrator' | 'health_professional';

export interface NewsAuthorizationSubject {
  userId: string;
  kind: NewsActorKind;
  permissions: readonly NewsPermission[];
}

export class NewsPermissionError extends Error {
  readonly permission: NewsPermission;

  constructor(permission: NewsPermission) {
    super(`Permissão necessária: ${permission}.`);
    this.name = 'NewsPermissionError';
    this.permission = permission;
  }
}

export function hasNewsPermission(
  subject: NewsAuthorizationSubject,
  permission: NewsPermission,
): boolean {
  return subject.permissions.includes(permission);
}

export function hasAnyNewsPermission(
  subject: NewsAuthorizationSubject,
  permissions: readonly NewsPermission[],
): boolean {
  return permissions.some((permission) => hasNewsPermission(subject, permission));
}

export function canEditNews(
  subject: NewsAuthorizationSubject,
  ownerId: string,
): boolean {
  if (hasNewsPermission(subject, 'news.edit_all')) return true;
  return (
    subject.userId === ownerId &&
    hasNewsPermission(subject, 'news.edit_own')
  );
}

export function requireNewsPermission(
  subject: NewsAuthorizationSubject,
  permission: NewsPermission,
): void {
  if (!hasNewsPermission(subject, permission)) {
    throw new NewsPermissionError(permission);
  }
}
