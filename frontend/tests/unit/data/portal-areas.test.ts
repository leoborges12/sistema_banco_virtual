import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { findPortalArea, portalAreas, type PortalAreaIcon } from '@/data/portal-areas';

const APP_DIR = path.resolve(__dirname, '..', '..', '..', 'app');
const VALID_ICONS: PortalAreaIcon[] = ['map', 'exam', 'health', 'document', 'news', 'links'];

function routeExists(href: string) {
  const segments = href.split('/').filter(Boolean);
  if (segments.length === 0) return true;
  if (segments.length === 1 && findPortalArea(segments[0])) return true;
  return existsSync(path.join(APP_DIR, ...segments, 'page.tsx'));
}

describe('portalAreas', () => {
  it('tem as cinco áreas principais do portal na ordem do menu', () => {
    expect(portalAreas.map((area) => area.slug)).toEqual([
      'unidades-de-saude',
      'informacoes-de-saude',
      'documentacao',
      'noticias',
      'links-uteis',
    ]);
  });

  it('não repete slugs', () => {
    const slugs = portalAreas.map((area) => area.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('usa slugs válidos para URL (minúsculas, sem acento e sem espaço)', () => {
    for (const area of portalAreas) {
      expect(area.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('preenche título, descrição e introdução de todas as áreas', () => {
    for (const area of portalAreas) {
      expect(area.title.trim(), area.slug).not.toBe('');
      expect(area.description.trim(), area.slug).not.toBe('');
      expect(area.introduction.trim(), area.slug).not.toBe('');
    }
  });

  it('usa apenas ícones conhecidos pela página inicial', () => {
    for (const area of portalAreas) {
      expect(VALID_ICONS, area.slug).toContain(area.icon);
    }
  });

  it('tem pelo menos um tópico por área e não repete títulos dentro da área', () => {
    for (const area of portalAreas) {
      expect(area.topics.length, area.slug).toBeGreaterThan(0);
      const titles = area.topics.map((topic) => topic.title);
      expect(new Set(titles).size, area.slug).toBe(titles.length);
    }
  });

  it('aponta links internos para rotas que existem no app', () => {
    const internalLinks = portalAreas.flatMap((area) => area.topics).filter((topic) => topic.href && !topic.external);
    expect(internalLinks.length).toBeGreaterThan(0);
    for (const topic of internalLinks) {
      expect(topic.href, topic.title).toMatch(/^\//);
      expect(routeExists(topic.href!), `rota inexistente: ${topic.href}`).toBe(true);
    }
  });

  it('marca links externos como external e usa HTTPS', () => {
    for (const topic of portalAreas.flatMap((area) => area.topics)) {
      if (topic.href?.startsWith('http')) {
        expect(topic.external, topic.title).toBe(true);
        expect(topic.href, topic.title).toMatch(/^https:\/\//);
      }
      if (topic.external) {
        expect(topic.href, topic.title).toBeDefined();
      }
    }
  });

  it('lista os portais oficiais em Links Úteis', () => {
    const hrefs = findPortalArea('links-uteis')?.topics.map((topic) => topic.href);
    expect(hrefs).toEqual(['https://www.gov.br/saude', 'https://saude.rs.gov.br', 'https://www.itaqui.rs.gov.br']);
  });
});

describe('findPortalArea', () => {
  it('encontra a área pelo slug', () => {
    expect(findPortalArea('documentacao')?.title).toBe('Documentação');
  });

  it('retorna undefined para slug inexistente', () => {
    expect(findPortalArea('nao-existe')).toBeUndefined();
  });

  it('diferencia maiúsculas, minúsculas e espaços', () => {
    expect(findPortalArea('Documentacao')).toBeUndefined();
    expect(findPortalArea(' documentacao ')).toBeUndefined();
    expect(findPortalArea('')).toBeUndefined();
  });
});
