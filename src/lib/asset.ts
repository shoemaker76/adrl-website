/** Prefix a public/ path with the site base, so the site works from a sub-folder. */
export const asset = (p: string) => (/^https?:/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''));

/** True for links that leave the site or open a file. */
export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href) || /\.(pdf|webp|jpe?g|png)$/i.test(href);

import type { Lang } from './i18n';

const MONTHS: Record<Lang, string[]> = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatDate(iso: string, withTime = false, lang: Lang = 'pt') {
  const d = new Date(iso);
  const date = `${d.getDate()} ${MONTHS[lang][d.getMonth()]} ${d.getFullYear()}`;
  if (!withTime) return date;
  const t = d.toLocaleTimeString(lang === 'en' ? 'en-GB' : 'pt-PT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' });
  return `${date}, ${t}`;
}

export function dayMonth(iso: string, lang: Lang = 'pt') {
  const d = new Date(iso);
  return { day: d.getDate(), month: MONTHS[lang][d.getMonth()], year: d.getFullYear() };
}
