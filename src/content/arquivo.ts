import type { Doc } from './types';

const years = (prefix: string, from: number, to: number): Doc[] =>
  Array.from({ length: to - from + 1 }, (_, i) => to - i).map((y) => ({ label: String(y), href: `/docs/arquivo/${prefix}-${y}.pdf` }));

export const planos = years('plano-actividades', 2006, 2011);
export const relatorios = years('relatorio-actividades', 2005, 2010);

/** The Association newspaper, plus two special editions. */
export const jornal: Doc[] = [
  { label: 'Ano II, nº VI', href: '/docs/jornal/ano-ii-n-vi.pdf' },
  { label: 'Ano II, nº V', href: '/docs/jornal/ano-ii-n-v.pdf' },
  { label: 'Ano II, nº IV', href: '/docs/jornal/ano-ii-n-iv.pdf' },
  { label: 'Ano II, nº III', href: '/docs/jornal/ano-ii-n-iii.pdf' },
  { label: 'Ano II, nº II', href: '/docs/jornal/ano-ii-n-ii.pdf' },
  { label: 'Ano II, nº I', href: '/docs/jornal/ano-ii-n-i.pdf' },
  { label: 'Ano I, nº VI', href: '/docs/jornal/ano-i-n-vi.pdf' },
  { label: 'Ano I, nº V', href: '/docs/jornal/ano-i-n-v.pdf' },
  { label: 'Ano I, nº IV', href: '/docs/jornal/ano-i-n-iv.pdf' },
  { label: 'Ano I, nº III', href: '/docs/jornal/ano-i-n-iii.pdf' },
  { label: 'Ano I, nº II', href: '/docs/jornal/ano-i-n-ii.pdf' },
  { label: 'Ano I, nº I', href: '/docs/jornal/ano-i-n-i.pdf' },
];

export const edicoesEspeciais: Doc[] = [
  { label: 'O Freixo', href: '/docs/jornal/o-freixo.pdf' },
  { label: 'Perlim-pim-pim', href: '/docs/jornal/perlim-pim-pim.pdf' },
];

export const outros: Doc[] = [
  { label: 'Comunicado', href: '/docs/arquivo/comunicado.pdf' },
  { label: 'Publicação em Diário da República (1980)', href: '/img/publicacao-diario-republica.webp' },
];
