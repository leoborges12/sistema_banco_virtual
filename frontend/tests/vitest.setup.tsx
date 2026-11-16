import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import type { ComponentProps, ReactNode } from 'react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

// next/link e next/image dependem do runtime do Next. Nos testes unitários
// eles viram <a> e <img> simples, mantendo os atributos que importam.
vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: ReactNode } & ComponentProps<'a'>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt, fill: _fill, priority: _priority, unoptimized: _unoptimized, ...props }: { src: string; alt: string; fill?: boolean; priority?: boolean; unoptimized?: boolean } & ComponentProps<'img'>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

// notFound() e redirect() interrompem a renderização lançando um erro.
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
  redirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
}));
