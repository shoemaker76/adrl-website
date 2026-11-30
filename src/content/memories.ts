// Memórias: every past event of the association in one place, each with its
// photos. Built from the activities, the Rota das Cortelhas editions and the
// photo sets that used to sit on the section pages.
import type { Block, Doc, Page, Translation } from './types';
import type { SlidePhoto } from '../components/Slideshow';
import type { Lang } from '../lib/i18n';
import { activities } from './activities';
import { editions, endurance, type Edition } from './btt';
import { activitiesEn } from './en/activities';
import { editionsEn, enduranceEn } from './en/btt';
import { sectionEventPhotoAltEn, sectionEventsEn } from './en/sections';
import { dateToEn } from './en/other';
import galleriesData from '../data/galleries.json';

type GalleryPhoto = { src: string; thumb: string; width: number; height: number };
const galleries = galleriesData as Record<string, { title: string; photos: GalleryPhoto[] }>;

export type Memory = {
  slug: string;
  title: string;
  summary: string;
  /** year used to group and sort; undefined when the original site gave no date */
  year?: string;
  /** date as shown to visitors, when known */
  date?: string;
  /** short facts shown under the title, e.g. number of riders */
  stats?: string[];
  /** text blocks (photos are moved to the slideshow) */
  body: Block[];
  photos: SlidePhoto[];
  docs?: Doc[];
  links?: Doc[];
};

const galleryPhotos = (id: string, alt: string): SlidePhoto[] =>
  (galleries[id]?.photos ?? []).map((p) => ({ src: p.src, thumb: p.thumb, width: p.width, height: p.height, alt }));

/** Splits page blocks into text and photos (images and galleries). */
function split(body: Block[], title: string) {
  const photos: SlidePhoto[] = [];
  const text: Block[] = [];
  for (const b of body) {
    if (b.type === 'img') photos.push({ src: b.src, alt: b.alt, caption: b.caption });
    else if (b.type === 'gallery') photos.push(...galleryPhotos(b.id, b.title ?? title));
    else text.push(b);
  }
  // a heading whose only content was photos would now be empty: drop it
  const kept = text.filter((b, i) => b.type !== 'h' || (text[i + 1] && text[i + 1].type !== 'h'));
  return { text: kept, photos };
}

/** Applies an English translation to a page; anything missing stays Portuguese. */
export function localize<T extends Page>(page: T, tr?: Translation): T {
  return tr ? { ...page, ...Object.fromEntries(Object.entries(tr).filter(([, v]) => v !== undefined)) } : page;
}

function fromActivity(source: Page, lang: Lang): Memory {
  const a = lang === 'en' ? localize(source, activitiesEn[source.slug]) : source;
  const { text, photos } = split(a.body, a.title);
  // the cover goes first when it isn't already among the photos
  if (a.cover && !photos.some((p) => p.src === a.cover)) photos.unshift({ src: a.cover, alt: a.title });
  return { slug: a.slug, title: a.title, summary: a.summary, year: a.date, body: text, photos };
}

function fromEdition(source: Edition, lang: Lang): Memory {
  const en = lang === 'en' ? editionsEn[source.year] : undefined;
  const e = en ? { ...source, ...en, date: dateToEn(source.date) } : source;
  const { text, photos } = split(e.body, e.name);
  const lead: SlidePhoto[] = [];
  if (e.photo) lead.push({ src: e.photo, alt: `Rota das Cortelhas ${e.year}` });
  if (e.poster) lead.push({ src: e.poster, alt: `${en ? 'Poster for the Rota das Cortelhas' : 'Cartaz da Rota das Cortelhas'} ${e.year}` });
  const galleryAlt = (g: string) => (en ? `Rota das Cortelhas ${e.year}` : (galleries[g]?.title ?? e.name));
  return {
    slug: `rota-das-cortelhas-${e.year}`,
    title: e.name,
    summary: `${e.date}: ${e.stats.join(', ')}.`,
    year: e.year,
    date: e.date,
    stats: e.stats,
    body: text,
    photos: [...lead, ...photos, ...(e.galleries ?? []).flatMap((g) => galleryPhotos(g, galleryAlt(g)))],
    docs: e.results,
    links: e.photos,
  };
}

function enduranceMemory(lang: Lang): Memory {
  const en = lang === 'en';
  const e = en ? { ...endurance, ...enduranceEn } : endurance;
  const { text, photos } = split(e.body, e.name);
  return {
    slug: '3h-resistencia',
    title: e.name,
    summary: en ? enduranceEn.summary : 'A 1ª prova de resistência em BTT da ADR Loureiro: 3 horas, 62 dorsais.',
    year: '2012',
    date: en ? '17 November 2012' : '17 de Novembro de 2012',
    stats: en ? enduranceEn.stats : ['62 dorsais', '9,5 km'],
    body: text,
    photos: [{ src: e.poster, alt: en ? 'Poster for the 3H Endurance ADR Loureiro' : 'Cartaz da 3H Resistência ADR Loureiro' }, ...photos],
    docs: e.results,
    links: e.photos,
  };
}

/** A section event in English: same photos, translated text and photo descriptions. */
function sectionEventEn(m: Memory): Memory {
  const tr = sectionEventsEn[m.slug];
  if (!tr) return m;
  const alt = sectionEventPhotoAltEn[m.slug];
  return {
    ...m,
    title: tr.title ?? m.title,
    summary: tr.summary ?? m.summary,
    body: tr.body ?? m.body,
    links: tr.links ?? m.links,
    photos: alt ? m.photos.map((p) => ({ ...p, alt })) : m.photos,
  };
}

/** Photo sets that were only on the section pages, as events of their own. */
const sectionEvents: Memory[] = [
  {
    slug: 'descida-do-rio-mondego',
    title: 'Descida do Rio Mondego',
    summary: 'Descida do rio Mondego em canoa, organizada pela secção Aventura.',
    body: [
      {
        type: 'p',
        text: 'Uma das acções da secção Aventura, que procura mobilizar as camadas mais jovens através da realização de actividades saudáveis e possibilitar o contacto próximo e equilibrado com a natureza.',
      },
    ],
    photos: galleryPhotos('river-descent', 'Descida do Rio Mondego em canoa'),
    links: [{ label: 'Secção Aventura', href: '/seccoes/aventura' }],
  },
  {
    slug: 'passeio-pedestre',
    title: 'Passeio Pedestre',
    summary: 'Passeio pedestre de exploração da natureza, organizado pela secção Aventura.',
    body: [
      {
        type: 'p',
        text: 'Os passeios pedestres de exploração da natureza são uma das acções da secção Aventura, que procura possibilitar o contacto próximo e equilibrado com a natureza.',
      },
    ],
    photos: galleryPhotos('hike', 'Passeio pedestre'),
    links: [{ label: 'Secção Aventura', href: '/seccoes/aventura' }],
  },
  {
    slug: 'excursao-a-obidos',
    title: 'Excursão a Óbidos',
    summary: 'Excursão para os sócios, a população e as aldeias vizinhas.',
    body: [
      {
        type: 'p',
        text: 'A secção de Apoio à Comunidade organiza todos os anos uma excursão para os sócios, população e aldeias vizinhas, para proporcionar convívio entre a população.',
      },
    ],
    photos: galleryPhotos('obidos-trip', 'Excursão a Óbidos'),
    links: [{ label: 'Secção Apoio à Comunidade', href: '/seccoes/apoio-a-comunidade' }],
  },
  {
    slug: 'avaliacao-da-tensao-arterial',
    title: 'Avaliação da Tensão Arterial',
    summary: 'Avaliação mensal e gratuita da tensão arterial, na sede da ADRL.',
    body: [
      {
        type: 'p',
        text: 'Avaliação da tensão arterial, no último Domingo do mês, coincidente com o dia da Feira Mensal, a todos os sócios interessados, com registo individual, na sede da ADRL.',
      },
    ],
    photos: galleryPhotos('blood-pressure', 'Avaliação da tensão arterial na sede'),
    links: [{ label: 'Secção Apoio à Comunidade', href: '/seccoes/apoio-a-comunidade' }],
  },
  {
    slug: 'teatro',
    title: 'Teatro',
    summary: 'O grupo de teatro do Loureiro em palco.',
    body: [
      {
        type: 'p',
        text: 'O grupo de teatro do Loureiro representa as suas peças nas festas da Associação, como a Festa de Natal.',
      },
    ],
    photos: galleryPhotos('theatre', 'Grupo de teatro do Loureiro'),
    links: [
      { label: 'Festa de Natal 2008', href: '/memorias/festa-de-natal-2008' },
      { label: 'Secção Cultural e Recreativa', href: '/seccoes/cultural-recreativa' },
    ],
  },
  {
    slug: 'feira-medieval-de-coimbra',
    title: 'Feira Medieval de Coimbra',
    summary: 'A ADRL na Feira Medieval de Coimbra, a vender e construir brinquedos da época.',
    body: [
      {
        type: 'p',
        text: 'A Associação participa na Feira Medieval de Coimbra, vendendo e construindo brinquedos da época, com o objectivo de recriar o ambiente lúdico da época.',
      },
    ],
    photos: galleryPhotos('medieval-fair', 'Feira Medieval de Coimbra'),
    links: [{ label: 'Secção Cultural e Recreativa', href: '/seccoes/cultural-recreativa' }],
  },
  {
    slug: 'os-caminhos-da-rota-das-cortelhas',
    title: 'Os caminhos da Rota das Cortelhas',
    summary: 'Os trilhos em redor do Loureiro por onde passa a Rota das Cortelhas.',
    body: [{ type: 'p', text: 'Fotografias dos caminhos rurais em redor da aldeia do Loureiro por onde passa a Rota das Cortelhas.' }],
    photos: galleryPhotos('btt-trails', 'Caminho da Rota das Cortelhas'),
  },
  {
    slug: 'exposicoes',
    title: 'Exposições',
    summary: 'Exposições temáticas para divulgar o património cultural.',
    body: [
      {
        type: 'p',
        text: 'Divulgar o património cultural através de exposições temáticas é um dos objectivos da secção Cultural e Recreativa, como a exposição de brinquedos populares da Associação.',
      },
    ],
    photos: galleryPhotos('exhibitions', 'Exposição da ADR Loureiro'),
    links: [
      { label: 'Brinquedos Populares', href: '/brinquedos' },
      { label: 'Secção Cultural e Recreativa', href: '/seccoes/cultural-recreativa' },
    ],
  },
];

/**
 * Exact dates, from the event's text, its poster or the camera date stamped on
 * its photos. Events not listed here only have a year (or none).
 */
const DATES: Record<string, string> = {
  '30-aniversario-da-adrl': '13 e 14 de Novembro de 2010',
  'aniversario-da-adrl-2006': '18 e 19 de Novembro de 2006',
  petanca: '3 de Agosto de 2013',
  'campeonato-de-petanca-2011': '31 de Julho de 2011',
  'campeonato-de-petanque-2010': '7 de Agosto de 2010',
  'feira-de-gastronomia-2012': '1 e 2 de Setembro de 2012',
  'feira-de-gastronomia-2010': '11 e 12 de Setembro de 2010',
  'feira-de-gastronomia-2009': '12 e 13 de Setembro de 2009',
  'festa-de-natal-2011': '25 de Dezembro de 2011',
  'festa-de-natal-2009': '25 de Dezembro de 2009',
  'festa-de-natal-2008': '25 de Dezembro de 2008',
  'festa-de-natal-2007': '25 de Dezembro de 2007',
  'caminhada-da-invebora': '13 de Junho de 2010',
  rvcc: '13 de Março de 2008',
  'contrato-programa': '6 de Julho de 2009',
  'campeonato-de-sueca': '14 de Novembro de 2009',
  paintball: '19 de Julho de 2009',
  'futebol-5': '30 e 31 de Maio de 2009',
  'torneio-de-futebol-5-2007': '3 de Junho de 2007',
  'loureiro-activo': '27 de Julho de 2008',
  'loureiro-activo-2009': '26 de Julho de 2009',
  'coro-misto': '27 de Outubro de 2007',
  'dia-da-crianca': '15 de Junho de 2008',
  'festa-sao-sebastiao': '4 a 6 de Fevereiro de 2011',
  'maratona-btt-cidade-de-coimbra-2014': '11 de Maio de 2014',
  'maratona-btt-cidade-de-coimbra-2013': '24 de Março de 2013',
  'descida-do-rio-mondego': '15 de Julho de 2007',
  'passeio-pedestre': '2 de Julho de 2005',
  'excursao-a-obidos': '22 de Outubro de 2006',
  'avaliacao-da-tensao-arterial': '20 de Março de 2005',
  teatro: '14 de Novembro de 2004',
  'os-caminhos-da-rota-das-cortelhas': '15 de Fevereiro de 2014',
};

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** "13 e 14 de Novembro de 2010" -> "2010-11-13", for ordering within a year. */
function sortKey(m: Memory) {
  const d = /(\d{1,2})\D[^]*?de (\p{L}+) de (\d{4})/u.exec(m.date ?? '');
  if (!d) return `${m.year ?? '0000'}-00-00`;
  const month = MONTHS.indexOf(d[2].toLowerCase()) + 1;
  return `${d[3]}-${String(month).padStart(2, '0')}-${d[1].padStart(2, '0')}`;
}

function withDate(m: Memory): Memory {
  const date = m.date ?? DATES[m.slug];
  const year = m.year ?? date?.match(/\d{4}/)?.[0];
  return { ...m, date, year };
}

/** All memories in Portuguese, newest first; undated ones last. */
const memoriesPt: Memory[] = [
  ...activities.map((a) => fromActivity(a, 'pt')),
  ...editions.map((e) => fromEdition(e, 'pt')),
  enduranceMemory('pt'),
  ...sectionEvents,
]
  .map(withDate)
  .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

/** The same memories in English, in the same order. */
const memoriesEn: Memory[] = (() => {
  const all = [
    ...activities.map((a) => fromActivity(a, 'en')),
    ...editions.map((e) => fromEdition(e, 'en')),
    enduranceMemory('en'),
    ...sectionEvents.map(sectionEventEn),
  ].map((m) => {
    const date = m.date ?? (DATES[m.slug] ? dateToEn(DATES[m.slug]) : undefined);
    return { ...m, date, year: m.year ?? DATES[m.slug]?.match(/\d{4}/)?.[0] };
  });
  const order = new Map(memoriesPt.map((m, i) => [m.slug, i]));
  return all.sort((a, b) => (order.get(a.slug) ?? 0) - (order.get(b.slug) ?? 0));
})();

export const getMemories = (lang: Lang) => (lang === 'en' ? memoriesEn : memoriesPt);

export const findMemory = (lang: Lang, slug?: string) => getMemories(lang).find((m) => m.slug === slug);
