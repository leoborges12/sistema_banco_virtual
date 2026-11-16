import { describe, expect, it } from 'vitest';

import { cn } from '@/lib/utils';

describe('cn', () => {
  it('junta classes simples', () => {
    expect(cn('p-4', 'text-sm')).toBe('p-4 text-sm');
  });

  it('ignora valores falsos e aceita objetos condicionais', () => {
    const inactive = false;
    expect(cn('base', inactive && 'hidden', null, undefined, { ativo: true, inativo: false })).toBe('base ativo');
  });

  it('resolve conflitos do Tailwind mantendo a última classe', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('bg-white text-navy', 'bg-turquoise')).toBe('text-navy bg-turquoise');
  });

  it('retorna string vazia sem argumentos', () => {
    expect(cn()).toBe('');
  });
});
