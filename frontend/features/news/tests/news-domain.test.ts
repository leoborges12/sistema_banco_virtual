import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  canEditNews,
  hasNewsPermission,
  requireNewsPermission,
  type NewsAuthorizationSubject,
} from '../permissions';
import { validateNews } from '../schema';
import {
  canTransitionNewsStatus,
  countNewsByStatus,
  isPublicNews,
  listPublicNews,
  NewsDomainError,
  selectNewsHighlights,
  setNewsFeatured,
  transitionNewsStatus,
} from '../service';
import { deserializeAdminNews } from '../admin-storage';
import type { News } from '../types';

const BASE_DATE = '2026-04-10T12:00:00.000Z';

function createNews(overrides: Partial<News> = {}): News {
  return {
    id: 'news-1',
    slug: 'noticia-valida',
    title: 'Notícia institucional válida',
    summary: 'Resumo completo da notícia institucional.',
    content: 'Conteúdo completo e revisado para publicação no portal.',
    category: 'Comunicados',
    author: 'Comunicação em Saúde',
    image: null,
    status: 'published',
    featured: false,
    createdAt: BASE_DATE,
    updatedAt: BASE_DATE,
    publishedAt: BASE_DATE,
    ...overrides,
  };
}

void describe('validação de notícias', () => {
  void it('aceita uma notícia completa e válida', () => {
    assert.deepEqual(validateNews(createNews()), []);
  });

  void it('rejeita campos obrigatórios vazios e publicação sem data', () => {
    const issues = validateNews(createNews({ title: ' ', publishedAt: null }));
    assert.ok(issues.some((issue) => issue.field === 'title'));
    assert.ok(issues.some((issue) => issue.field === 'publishedAt'));
  });
});

void describe('transições e publicação', () => {
  void it('permite somente as transições editoriais previstas', () => {
    assert.equal(canTransitionNewsStatus('draft', 'published'), true);
    assert.equal(canTransitionNewsStatus('published', 'archived'), true);
    assert.equal(canTransitionNewsStatus('archived', 'draft'), true);
    assert.equal(canTransitionNewsStatus('archived', 'published'), false);
    assert.equal(canTransitionNewsStatus('published', 'draft'), false);
  });

  void it('preenche a data ao publicar um rascunho válido', () => {
    const draft = createNews({ status: 'draft', publishedAt: null });
    const published = transitionNewsStatus(draft, 'published', BASE_DATE);
    assert.equal(published.status, 'published');
    assert.equal(published.publishedAt, BASE_DATE);
  });

  void it('contabiliza os três estados editoriais', () => {
    assert.deepEqual(
      countNewsByStatus([
        createNews(),
        createNews({ id: 'draft', status: 'draft' }),
        createNews({ id: 'archived', status: 'archived' }),
      ]),
      { draft: 1, published: 1, archived: 1 },
    );
  });

  void it('bloqueia publicação sem os campos obrigatórios', () => {
    const draft = createNews({ status: 'draft', content: '', publishedAt: null });
    assert.throws(
      () => transitionNewsStatus(draft, 'published', BASE_DATE),
      (error) =>
        error instanceof NewsDomainError &&
        error.code === 'NEWS_NOT_PUBLISHABLE',
    );
  });

  void it('bloqueia transição editorial inválida', () => {
    const archived = createNews({ status: 'archived' });
    assert.throws(
      () => transitionNewsStatus(archived, 'published', BASE_DATE),
      (error) =>
        error instanceof NewsDomainError &&
        error.code === 'INVALID_STATUS_TRANSITION',
    );
  });
});

void describe('consultas públicas e destaques', () => {
  void it('mantém destaque somente em notícias publicadas', () => {
    const published = setNewsFeatured(createNews(), true, BASE_DATE);
    const draft = setNewsFeatured(
      createNews({ status: 'draft', publishedAt: null }),
      true,
      BASE_DATE,
    );
    const archived = setNewsFeatured(
      createNews({ status: 'archived' }),
      true,
      BASE_DATE,
    );

    assert.equal(published.featured, true);
    assert.equal(setNewsFeatured(published, false, BASE_DATE).featured, false);
    assert.equal(draft.featured, false);
    assert.equal(archived.featured, false);
  });

  void it('ordena notícias públicas por publicação decrescente', () => {
    const older = createNews({ id: 'older', slug: 'older' });
    const newer = createNews({
      id: 'newer',
      slug: 'newer',
      publishedAt: '2026-05-10T12:00:00.000Z',
    });
    assert.deepEqual(
      listPublicNews([older, newer]).map((item) => item.id),
      ['newer', 'older'],
    );
  });

  void it('não expõe rascunhos, arquivadas ou registros inválidos', () => {
    assert.equal(isPublicNews(createNews()), true);
    assert.equal(isPublicNews(createNews({ status: 'draft' })), false);
    assert.equal(isPublicNews(createNews({ status: 'archived' })), false);
    assert.equal(isPublicNews(createNews({ content: '' })), false);
  });

  void it('prioriza destaque manual, completa com recentes e remove duplicações', () => {
    const manual = createNews({
      id: 'manual',
      slug: 'manual',
      featured: true,
      publishedAt: '2026-01-10T12:00:00.000Z',
    });
    const recent = createNews({
      id: 'recent',
      slug: 'recent',
      publishedAt: '2026-06-10T12:00:00.000Z',
    });
    const older = createNews({
      id: 'older',
      slug: 'older',
      publishedAt: '2026-05-10T12:00:00.000Z',
    });
    const draftFeatured = createNews({
      id: 'draft',
      slug: 'draft',
      status: 'draft',
      featured: true,
    });

    assert.deepEqual(
      selectNewsHighlights([recent, manual, older, manual, draftFeatured], 3).map(
        (item) => item.id,
      ),
      ['manual', 'recent', 'older'],
    );
  });
});

void describe('compatibilidade do armazenamento administrativo', () => {
  void it('converte os três estados legados sem publicar itens em revisão', () => {
    const legacyBase = {
      id: 'legacy',
      title: 'Notícia antiga preservada',
      summary: 'Resumo completo da notícia antiga.',
      content: 'Conteúdo completo da notícia antiga armazenada localmente.',
      category: 'Comunicados',
      responsible: 'Equipe de Comunicação',
      publishDate: '2026-04-10',
      updatedAt: '10/04/2026 às 09:30',
    };
    const snapshot = deserializeAdminNews(JSON.stringify([
      { ...legacyBase, id: 'published', status: 'Publicado', featured: true },
      { ...legacyBase, id: 'review', status: 'Em revisão', featured: true },
      { ...legacyBase, id: 'draft', status: 'Rascunho' },
    ]));

    assert.ok(snapshot);
    assert.deepEqual(
      snapshot.news.map((item) => item.status),
      ['published', 'draft', 'draft'],
    );
    assert.deepEqual(
      snapshot.news.map((item) => item.featured),
      [true, false, false],
    );
    assert.equal(snapshot.migrated, true);
  });

  void it('normaliza destaque inválido em registros do formato atual', () => {
    const snapshot = deserializeAdminNews(JSON.stringify([
      createNews({ status: 'archived', featured: true }),
    ]));

    assert.ok(snapshot);
    assert.equal(snapshot.news[0]?.featured, false);
    assert.equal(snapshot.migrated, true);
  });
});

void describe('permissões editoriais', () => {
  const editor: NewsAuthorizationSubject = {
    userId: 'user-1',
    kind: 'health_professional',
    permissions: ['news.create', 'news.edit_own'],
  };

  void it('não concede publicação automaticamente a profissional de saúde', () => {
    assert.equal(hasNewsPermission(editor, 'news.publish'), false);
    assert.throws(() => requireNewsPermission(editor, 'news.publish'));
  });

  void it('permite edição própria e bloqueia edição de terceiros', () => {
    assert.equal(canEditNews(editor, 'user-1'), true);
    assert.equal(canEditNews(editor, 'user-2'), false);
  });

  void it('permite edição global somente quando explicitamente concedida', () => {
    const administrator: NewsAuthorizationSubject = {
      userId: 'admin-1',
      kind: 'administrator',
      permissions: ['news.edit_all'],
    };
    assert.equal(canEditNews(administrator, 'user-2'), true);
  });
});
