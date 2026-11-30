import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { PortalFooter } from '@/components/layout/portal-footer';
import { PortalHeader } from '@/components/layout/portal-header';

const expectedNavigation = [
  ['Início', '/'],
  ['Unidades de Saúde', '/unidades-de-saude'],
  ['Informações de saúde', '/informacoes-de-saude'],
  ['Documentação', '/documentacao'],
  ['Notícias', '/noticias'],
  ['Links Úteis', '/links-uteis'],
  ['Acesso', '/acesso'],
];

describe('PortalHeader', () => {
  it('leva o logotipo para a página inicial com nome acessível', () => {
    render(<PortalHeader />);
    // O nome acessível contém o texto visível (WCAG 2.5.3) e informa o destino.
    const logo = screen.getByRole('link', { name: /Portal de Saúde.*Informação e acesso.*\(página inicial\)/ });
    expect(logo).toHaveAttribute('href', '/');
    expect(logo).not.toHaveAttribute('aria-label');
  });

  it.each(['Navegação principal', 'Navegação móvel'])('%s tem todos os links do portal', (navName) => {
    render(<PortalHeader />);
    const nav = screen.getByRole('navigation', { name: navName, hidden: true });
    const links = within(nav)
      .getAllByRole('link', { hidden: true })
      .map((link) => [link.textContent?.trim(), link.getAttribute('href')]);
    expect(links).toEqual(expectedNavigation);
  });

  it('usa um menu recolhível (details/summary) no celular', () => {
    const { container } = render(<PortalHeader />);
    const details = container.querySelector('details');
    expect(details).not.toBeNull();
    expect(details).not.toHaveAttribute('open');
    expect(details?.querySelector('summary')).toHaveTextContent('Menu principal');
  });
});

describe('PortalFooter', () => {
  it('mostra a identificação do portal e o link da documentação', () => {
    render(<PortalFooter />);
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Portal de Saúde')).toBeInTheDocument();
    expect(within(footer).getByText('Instituição responsável: a definir')).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Acessar documentação' })).toHaveAttribute('href', '/documentacao');
  });
});
