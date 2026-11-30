import type { Doc } from './types';

const years = (prefix: string, from: number, to: number): Doc[] =>
  Array.from({ length: to - from + 1 }, (_, i) => to - i).map((y) => ({ label: String(y), href: `/docs/archive/${prefix}-${y}.pdf` }));

export const activityPlans = years('plano-actividades', 2006, 2011);
export const activityReports = years('relatorio-actividades', 2005, 2010);

/** The Association newspaper, plus two special editions. */
export const newspaper: Doc[] = [
  { label: 'Ano II, nº VI', href: '/docs/newspaper/ano-ii-n-vi.pdf' },
  { label: 'Ano II, nº V', href: '/docs/newspaper/ano-ii-n-v.pdf' },
  { label: 'Ano II, nº IV', href: '/docs/newspaper/ano-ii-n-iv.pdf' },
  { label: 'Ano II, nº III', href: '/docs/newspaper/ano-ii-n-iii.pdf' },
  { label: 'Ano II, nº II', href: '/docs/newspaper/ano-ii-n-ii.pdf' },
  { label: 'Ano II, nº I', href: '/docs/newspaper/ano-ii-n-i.pdf' },
  { label: 'Ano I, nº VI', href: '/docs/newspaper/ano-i-n-vi.pdf' },
  { label: 'Ano I, nº V', href: '/docs/newspaper/ano-i-n-v.pdf' },
  { label: 'Ano I, nº IV', href: '/docs/newspaper/ano-i-n-iv.pdf' },
  { label: 'Ano I, nº III', href: '/docs/newspaper/ano-i-n-iii.pdf' },
  { label: 'Ano I, nº II', href: '/docs/newspaper/ano-i-n-ii.pdf' },
  { label: 'Ano I, nº I', href: '/docs/newspaper/ano-i-n-i.pdf' },
];

export const specialEditions: Doc[] = [
  { label: 'O Freixo', href: '/docs/newspaper/o-freixo.pdf' },
  { label: 'Perlim-pim-pim', href: '/docs/newspaper/perlim-pim-pim.pdf' },
];

export const otherDocuments: Doc[] = [
  { label: 'Comunicado', href: '/docs/archive/comunicado.pdf' },
  { label: 'Publicação em Diário da República (1980)', href: '/img/official-gazette-1980.webp' },
];
