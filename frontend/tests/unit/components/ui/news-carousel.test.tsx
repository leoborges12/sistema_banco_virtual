import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import NewsCarousel from '@/components/ui/news-carousel';

const items = [
  { id: 'n1', title: 'Notícia um', excerpt: 'Resumo um', date: '10/04/2026', image: '/images/news/vacina.jpg' },
  { id: 'n2', title: 'Notícia dois', excerpt: 'Resumo dois', date: '05/04/2026' },
  { id: 'n3', title: 'Notícia três', excerpt: 'Resumo três', date: '01/04/2026', image: '/images/news/calor.jpg' },
];

function slideOf(title: string) {
  return screen.getByRole('heading', { name: title }).closest('.absolute') as HTMLElement;
}

function activeTitle() {
  const active = items.filter((item) => slideOf(item.title).classList.contains('opacity-100'));
  expect(active).toHaveLength(1);
  return active[0].title;
}

describe('NewsCarousel', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('não renderiza nada sem notícias', () => {
    const { container } = render(<NewsCarousel items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('começa na primeira notícia e mostra data, título e resumo de todas', () => {
    render(<NewsCarousel items={items} />);
    expect(activeTitle()).toBe('Notícia um');
    for (const item of items) {
      expect(screen.getByText(item.date)).toBeInTheDocument();
      expect(screen.getByText(item.excerpt)).toBeInTheDocument();
    }
  });

  it('usa o título como texto alternativo da imagem e mostra fundo quando não há imagem', () => {
    render(<NewsCarousel items={items} />);
    expect(screen.getByAltText('Notícia um')).toHaveAttribute('src', '/images/news/vacina.jpg');
    expect(screen.queryByAltText('Notícia dois')).not.toBeInTheDocument();
    expect(slideOf('Notícia dois').querySelector('.bg-ice')).not.toBeNull();
  });

  it('avança e volta pelos botões, dando a volta nas pontas', () => {
    render(<NewsCarousel items={items} />);
    const next = screen.getByRole('button', { name: '▶' });
    const previous = screen.getByRole('button', { name: '◀' });

    fireEvent.click(previous);
    expect(activeTitle()).toBe('Notícia três');

    fireEvent.click(next);
    expect(activeTitle()).toBe('Notícia um');

    fireEvent.click(next);
    fireEvent.click(next);
    expect(activeTitle()).toBe('Notícia três');
  });

  it('tem um indicador por notícia e vai direto para a escolhida', () => {
    render(<NewsCarousel items={items} />);
    const indicators = screen.getAllByRole('button', { name: /Ir para notícia/ });
    expect(indicators).toHaveLength(items.length);

    fireEvent.click(screen.getByRole('button', { name: 'Ir para notícia 3' }));
    expect(activeTitle()).toBe('Notícia três');
    expect(indicators[2]).toHaveClass('bg-turquoise');
    expect(indicators[0]).not.toHaveClass('bg-turquoise');
  });

  it('troca de notícia sozinho a cada 4 segundos', () => {
    render(<NewsCarousel items={items} />);
    act(() => {
      vi.advanceTimersByTime(3999);
    });
    expect(activeTitle()).toBe('Notícia um');
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(activeTitle()).toBe('Notícia dois');
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(activeTitle()).toBe('Notícia um');
  });

  it('para o temporizador ao sair da tela', () => {
    const { unmount } = render(<NewsCarousel items={items} />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('desativa cliques nos slides escondidos', () => {
    render(<NewsCarousel items={items} />);
    expect(slideOf('Notícia um')).not.toHaveClass('pointer-events-none');
    expect(slideOf('Notícia dois')).toHaveClass('pointer-events-none');
  });
});
