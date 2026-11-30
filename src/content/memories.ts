// Memórias: every past event of the association in one place, each with its
// photos. Built from the activities, the Rota das Cortelhas editions and the
// photo sets that used to sit on the section pages.
import type { Block, Doc, Page } from './types';
import type { SlidePhoto } from '../components/Slideshow';
import { activities } from './activities';
import { editions, endurance, type Edition } from './btt';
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
  /** editions of the same event, linked to each other */
  series?: 'rota-das-cortelhas';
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

function fromActivity(a: Page): Memory {
  const { text, photos } = split(a.body, a.title);
  // the cover goes first when it isn't already among the photos
  if (a.cover && !photos.some((p) => p.src === a.cover)) photos.unshift({ src: a.cover, alt: a.title });
  return { slug: a.slug, title: a.title, summary: a.summary, year: a.date, body: text, photos };
}

function fromEdition(e: Edition): Memory {
  const { text, photos } = split(e.body, e.name);
  const lead: SlidePhoto[] = [];
  if (e.photo) lead.push({ src: e.photo, alt: `Rota das Cortelhas ${e.year}` });
  if (e.poster) lead.push({ src: e.poster, alt: `Cartaz da Rota das Cortelhas ${e.year}` });
  return {
    slug: `rota-das-cortelhas-${e.year}`,
    title: e.name,
    summary: `${e.date}: ${e.stats.join(', ')}.`,
    year: e.year,
    date: e.date,
    stats: e.stats,
    body: text,
    photos: [...lead, ...photos, ...(e.galleries ?? []).flatMap((g) => galleryPhotos(g, galleries[g]?.title ?? e.name))],
    docs: e.results,
    links: e.photos,
    series: 'rota-das-cortelhas',
  };
}

const enduranceMemory: Memory = (() => {
  const { text, photos } = split(endurance.body, endurance.name);
  return {
    slug: '3h-resistencia',
    title: endurance.name,
    summary: 'A 1ª prova de resistência em BTT da ADR Loureiro: 3 horas, 62 dorsais.',
    year: '2012',
    date: '17 de Novembro de 2012',
    stats: ['62 dorsais', '9,5 km'],
    body: text,
    photos: [{ src: endurance.poster, alt: 'Cartaz da 3H Resistência ADR Loureiro' }, ...photos],
    docs: endurance.results,
    links: endurance.photos,
  };
})();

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

/** All memories, newest first; undated ones last. */
export const memories: Memory[] = [
  ...activities.map(fromActivity),
  ...editions.map(fromEdition),
  enduranceMemory,
  ...sectionEvents,
]
  .map(withDate)
  .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

/** Earlier addresses of events that were split into one event per year. */
export const memoryAliases: Record<string, string> = {
  'festa-de-natal': 'festa-de-natal-2008',
  aniversarios: '35-anos-da-adrl',
  'feira-de-gastronomia': 'feira-de-gastronomia-2012',
  'maratona-btt-cidade-de-coimbra': 'maratona-btt-cidade-de-coimbra-2014',
};

export const findMemory = (slug?: string) => memories.find((m) => m.slug === slug);

export const rotaEditions = memories.filter((m) => m.series === 'rota-das-cortelhas');
