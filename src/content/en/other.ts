import type { Translation } from '../types';
import type { BoardBody } from '../association';
import type { Toy } from '../toys';

// English versions of the toys, board, facilities and general site text.

export const toysIntroEn = [
  'Here we show some of the toys of our parents and grandparents, from the Associação Desportiva e Recreativa do Loureiro’s collection of traditional toys.',
  'The collection is made up of 30 panels illustrating the toys our parents and grandparents played with, along with several reconstructions of toys from that time.',
];

export const toysEn: Toy[] = [
  {
    name: 'Walker (Andador)',
    image: '/img/toys/walker.webp',
    aka: 'Also known as andarilho and andadeira.',
    text: [
      'Its main purpose was to teach children to walk. It was made of 6 wooden slats on three wheels; the child moved along, leaning on the frame.',
      'Images from the period show this object in use since very early times. It also appears in engravings from the Middle Ages and the Renaissance. Until recently it was used all over the country, but its harmful effects on bone development had already been pointed out by 18th-century educators. Indeed, a Portuguese author of that century, Francisco José de Almeida, wrote in his “Treatise on the Physical Education of Boys” (1971 edition): “using the walker is very harmful because, besides pressing on the children’s chests, it bends their legs, since their bones are very soft and they become deformed if made to walk too early”.',
      'Despite such old warnings, our parents surely still learned to walk with one!',
    ],
  },
  {
    name: 'Wooden motorbike (Mota)',
    image: '/img/toys/wooden-motorbike.webp',
    text: [
      'This toy is also made entirely of wood, with a board on three wheels, the front one used for steering.',
      'The motorbike, in all its forms, is another old toy. Like other toys, it is also found in other European countries and beyond. In Italy there is a 17th-century statue showing boys playing with one. A lovely idea, long before anyone spoke of the “Right to Play”!',
      'It rolls downhill on its own; on flat ground and uphill, friends push it with a stick, taking turns according to the rules they agree.',
    ],
  },
  {
    name: 'Cane gun (Espingarda de cana)',
    image: '/img/toys/cane-gun.webp',
    text: [
      'About a metre of cane carefully split in half, so that one half can be raised and held by a “trigger” which, when pulled, makes the halves strike each other with a small, harmless crack.',
      'It was used in the game of “leija”, a kind of hunt for the grapes that had escaped the grape pickers. On sunny autumn Sundays the youngsters jumped into the vineyards and soon came back, happy and proud of their catch, the grapes tied to their waists… as if to tell the grown-ups to be more careful with the harvest next time!',
      'The trouble was that the grape juice stained the boys’ trousers… and their mothers did not always share their pride in the great hunt.',
    ],
  },
  {
    name: 'Nut whirligig (Arraioco)',
    image: '/img/toys/nut-whirligig.webp',
    aka: 'Also known as rela, arrela or moinho de noz (nut mill).',
    text: [
      'A walnut with its kernel carefully removed, pierced from top to bottom by a stick carved at the upper end; a small wooden wheel is fixed to the lower end.',
      'Inside the shell, wound around the stick, is a string whose end comes out through a hole in the side. Pulling the string spins the stick, which then winds back the other way; pulling again keeps it going for as long as you like.',
      'At night, when the frogs were heard, people said “there go the arraiocos”, so alike is their croaking to the sound of this toy when it spins. In fact its name comes from that resemblance.',
      'It is a very old toy, shown in illuminated manuscripts, engravings and paintings. It appears, for example, in Bruegel’s famous painting.',
    ],
  },
];

export const otherToysEn = [
  { name: 'Cart (Carro)', image: '/img/toys/cart.webp' },
  { name: 'Carrula', image: '/img/toys/carrula.webp' },
  { name: 'Kick scooter (Trotinete)', image: '/img/toys/kick-scooter.webp' },
];

const BODY_NAMES: Record<string, string> = {
  Direcção: 'Board of Directors',
  'Assembleia Geral': 'General Assembly',
  'Conselho Fiscal': 'Audit Committee',
};

const ROLES: Record<string, string> = {
  Presidente: 'President',
  'Vice-Presidente': 'Vice-President',
  Secretário: 'Secretary',
  '1º Secretário': '1st Secretary',
  '2º Secretário': '2nd Secretary',
  Tesoureiro: 'Treasurer',
  Vogal: 'Member',
};

/** The same people, with English names for the bodies and roles. */
export const translateBoard = (list: BoardBody[]): BoardBody[] =>
  list.map((b) => ({ name: BODY_NAMES[b.name] ?? b.name, members: b.members.map(([role, name]) => [ROLES[role] ?? role, name]) }));

export const facilitiesEn: Record<string, Translation> = {
  sede: {
    title: 'Headquarters',
    summary: 'A ruined house rebuilt with everyone’s help.',
    body: [
      { type: 'p', text: 'You could say that A.D.R.L. began as the Loureiro Residents’ Committee.' },
      {
        type: 'p',
        text: 'At the time there was a strong wish to have a place of our own to serve the community, which was achieved soon after, by buying a ruined house and rebuilding it with everyone’s help.',
      },
      {
        type: 'p',
        text: 'Some years later, after the Residents’ Committee became what is now the Associação Desportiva e Recreativa do Loureiro, it bought the building next door, also in ruins, and rebuilt it, adding to its heritage.',
      },
      { type: 'img', src: '/img/headquarters.webp', alt: 'The ADR Loureiro headquarters building' },
    ],
  },
  'parque-desportivo': {
    title: 'Sports Park',
    summary: 'A full-size football pitch, an outdoor sports court, changing rooms and a support building.',
    body: [
      {
        type: 'p',
        text: 'The Associação Desportiva e Recreativa do Loureiro owns a sports ground with a full-size (11-a-side) football pitch and an outdoor multi-sports court used for several sports, such as five-a-side football, tennis and seven-a-side handball.',
      },
      { type: 'p', text: 'The grounds also have essential changing rooms and a support building.' },
      { type: 'img', src: '/img/sports-park.webp', alt: 'The ADR Loureiro sports court' },
    ],
  },
};

export const locationEn =
  'ADRL is in the village of Loureiro, in the hilly end of the parish of Cernache, about 12 km from the city of Coimbra, between the parish of Vila Seca (Casal dos Balaus and Alcouce), the parish of Almalaguês (Monte de Bera) and the parish of Assafarge (Abrunheira and Vale Cântaro).';

export const linksEn: Record<string, string> = {
  'https://www.freguesiadecernache.pt/': 'Cernache Parish Council',
  'https://www.cm-coimbra.pt': 'Coimbra City Council',
  'https://ipdj.gov.pt': 'Portuguese Institute of Sport and Youth',
  'https://www.inatel.pt': 'INATEL Foundation',
  'http://www.lobosdaserra.pt': 'Lobos da Serra — ADR Loureiro MTB and Trail Team',
};

export const timelineEn: Record<string, string> = {
  '1980': 'The Association is founded on 13 October, from the Loureiro Residents’ Committee.',
  '2007': 'The RVCC adult skills programme begins at the Loureiro school, with the Escola Profissional e Tecnológica do Sicó.',
  '2009': 'Signing of the programme contract “Health and Safety in Sports Facilities”.',
  '2010': '1st Rota das Cortelhas mountain bike race and 1st Invêbora Walk. 30th anniversary of ADRL.',
  '2013': '1st Loureiro Pétanque Championship.',
  '2015': '35 years of the Association.',
  '2018': '9th Rota das Cortelhas, with 120 riders.',
};

const MONTHS_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "13 e 14 de Novembro de 2010" -> "13 and 14 November 2010"; "4 a 6 de …" -> "4 to 6 …". */
export function dateToEn(pt: string) {
  return pt
    .replace(/ de (\p{L}+)/gu, (m, month: string) => {
      const i = MONTHS_PT.indexOf(month.toLowerCase());
      return i < 0 ? m : ` ${MONTHS_EN[i]}`;
    })
    .replace(/(\d) e (\d)/g, '$1 and $2')
    .replace(/(\d) a (\d)/g, '$1 to $2')
    .replace(/ (\p{L}+) de (\d{4})/u, ' $1 $2')
    .replace(/ (January|February|March|April|May|June|July|August|September|October|November|December) de (\d{4})/, ' $1 $2');
}
