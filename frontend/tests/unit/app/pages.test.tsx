import { render, screen, within } from '@testing-library/react';
import { notFound, redirect } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { portalAreas } from '@/data/portal-areas';
import AreaPage, { generateStaticParams } from '@/app/[slug]/page';
import AccessPage from '@/app/acesso/page';
import LegacyExamLocationsPage from '@/app/locais-de-exames/page';
import LegacyEsfPage from '@/app/mapeamento/esf/page';
import LegacyMappingPage from '@/app/mapeamento/page';
import NoticiasPage from '@/app/noticias/page';
import Home from '@/app/page';
import AboutPortalPage from '@/app/sobre-o-portal/page';
import EsfLocationPage from '@/app/unidades-de-saude/esf/page';

async function renderArea(slug: string) {
  return render(await AreaPage({ params: Promise.resolve({ slug }) }));
}

beforeEach(() => {
  vi.mocked(notFound).mockClear();
  vi.mocked(redirect).mockClear();
});

describe('Página inicial', () => {
  it('mostra o título do portal e a cidade', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1, name: 'Portal de Saúde' })).toBeInTheDocument();
    expect(screen.getByText('Itaqui, Rio Grande do Sul')).toBeInTheDocument();
  });

  it('tem um acesso rápido para cada área do portal', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: 'Acessos rápidos' });
    const links = within(section).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(portalAreas.map((area) => `/${area.slug}`));
    expect(links.map((link) => link.textContent)).toEqual(portalAreas.map((area) => area.title));
  });

  it('mostra as notícias em destaque com imagem descrita e link para todas', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: 'Notícias principais' });
    expect(within(section).getAllByRole('article')).toHaveLength(2);
    for (const image of within(section).getAllByRole('img')) {
      expect(image.getAttribute('alt')).not.toBe('');
    }
    expect(within(section).getByRole('link', { name: /Todas/ })).toHaveAttribute('href', '/noticias');
  });

  it('leva para Sobre o portal e Unidades de Saúde', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: /Sobre o portal/ })).toHaveAttribute('href', '/sobre-o-portal');
    expect(screen.getByRole('link', { name: /Conheça as unidades/ })).toHaveAttribute('href', '/unidades-de-saude');
  });
});

describe('Páginas das áreas ([slug])', () => {
  it('gera uma rota estática por área', () => {
    expect(generateStaticParams()).toEqual(portalAreas.map(({ slug }) => ({ slug })));
  });

  it.each(portalAreas.map((area) => [area.slug, area] as const))('renderiza a área %s com seus tópicos', async (_slug, area) => {
    await renderArea(area.slug);
    expect(screen.getByRole('heading', { level: 1, name: area.title })).toBeInTheDocument();
    expect(screen.getByText(area.introduction)).toBeInTheDocument();
    const contents = screen.getByRole('region', { name: 'Conteúdos e serviços' });
    for (const [index, topic] of area.topics.entries()) {
      expect(within(contents).getByText(topic.title)).toBeInTheDocument();
      expect(within(contents).getByText(`0${index + 1}`)).toBeInTheDocument();
    }
  });

  it('chama notFound para slug inexistente', async () => {
    await expect(renderArea('nao-existe')).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalledTimes(1);
  });

  it('abre links externos em nova aba com rel=noreferrer', async () => {
    await renderArea('links-uteis');
    const link = screen.getByRole('link', { name: /Ministério da Saúde/ });
    expect(link).toHaveAttribute('href', 'https://www.gov.br/saude');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });

  it('usa link interno para tópicos com rota e texto simples para tópicos sem rota', async () => {
    await renderArea('unidades-de-saude');
    const esf = screen.getByRole('link', { name: /Localizar a ESF pelo endereço/ });
    expect(esf).toHaveAttribute('href', '/unidades-de-saude/esf');
    expect(esf).not.toHaveAttribute('target');
    expect(screen.queryByRole('link', { name: /Locais de exames/ })).not.toBeInTheDocument();
    expect(screen.getByText('Locais de exames')).toBeInTheDocument();
  });

  it('tem link de volta para a página inicial', async () => {
    await renderArea('documentacao');
    expect(screen.getByRole('link', { name: /Página inicial/ })).toHaveAttribute('href', '/');
  });
});

describe('Páginas institucionais', () => {
  it('Acesso informa que o login ainda não existe e volta ao início', () => {
    render(<AccessPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Acesso' })).toBeInTheDocument();
    expect(screen.getByText(/ainda não requer login/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Voltar ao início/ })).toHaveAttribute('href', '/');
  });

  it('Sobre o portal leva às unidades de saúde', () => {
    render(<AboutPortalPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sobre o portal' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Conheça as unidades de saúde/ })).toHaveAttribute('href', '/unidades-de-saude');
  });

  it('Notícias mostra o carrossel e um card por notícia', () => {
    render(<NoticiasPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Notícias' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getAllByRole('button', { name: /Ir para notícia/ })).toHaveLength(3);
  });

  it('Localizar ESF mostra os três passos do serviço', () => {
    render(<EsfLocationPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Localizar a ESF pelo endereço' })).toBeInTheDocument();
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3);
  });
});

describe('Rotas antigas redirecionam', () => {
  it.each([
    ['/mapeamento', LegacyMappingPage, '/unidades-de-saude'],
    ['/locais-de-exames', LegacyExamLocationsPage, '/unidades-de-saude'],
    ['/mapeamento/esf', LegacyEsfPage, '/unidades-de-saude/esf'],
  ])('%s → %s', (_from, Page, to) => {
    expect(() => Page()).toThrow(`NEXT_REDIRECT:${to}`);
    expect(redirect).toHaveBeenCalledWith(to);
  });
});
