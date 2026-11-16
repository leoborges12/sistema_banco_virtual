import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MappingServicePage } from '@/components/sections/mapping-service-page';

const props = {
  title: 'Serviço de teste',
  description: 'Descrição do serviço de teste.',
  steps: ['Primeiro passo.', 'Segundo passo.', 'Terceiro passo.'],
};

describe('MappingServicePage', () => {
  it('mostra título e descrição recebidos', () => {
    render(<MappingServicePage {...props} />);
    expect(screen.getByRole('heading', { level: 1, name: props.title })).toBeInTheDocument();
    expect(screen.getByText(props.description)).toBeInTheDocument();
  });

  it('lista os passos numerados na ordem', () => {
    render(<MappingServicePage {...props} />);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(['1Primeiro passo.', '2Segundo passo.', '3Terceiro passo.']);
  });

  it('não quebra com lista de passos vazia', () => {
    render(<MappingServicePage {...props} steps={[]} />);
    expect(within(screen.getByRole('list')).queryAllByRole('listitem')).toHaveLength(0);
  });

  it('tem link de volta para as unidades de saúde', () => {
    render(<MappingServicePage {...props} />);
    expect(screen.getByRole('link', { name: /Voltar às unidades de saúde/ })).toHaveAttribute('href', '/unidades-de-saude');
  });

  it('incorpora o mapa de Itaqui com título acessível e carregamento lento', () => {
    render(<MappingServicePage {...props} />);
    const map = screen.getByTitle('Mapa Itaqui RS');
    expect(map.tagName).toBe('IFRAME');
    expect(map).toHaveAttribute('src', expect.stringContaining('Itaqui'));
    expect(map).toHaveAttribute('loading', 'lazy');
  });

  it('inclui cabeçalho e rodapé do portal', () => {
    render(<MappingServicePage {...props} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
