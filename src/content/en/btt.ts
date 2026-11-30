import type { Block, Doc } from '../types';

// English versions of the Rota das Cortelhas editions (src/content/btt.ts), by year.
// "BTT" (bicicleta todo-o-terreno) is mountain biking (MTB).
export type EditionEn = { name: string; stats: string[]; body: Block[]; results?: Doc[]; photos?: Doc[] };

const lobos = (id: number) => `https://www.lobosdaserra.pt/site/?module=publicCompetitions&target=tabs&id=${id}`;
const resultsLink = (id: number): Doc => ({ label: 'Results and photos (Lobos da Serra)', href: lobos(id) });

export const editionsEn: Record<string, EditionEn> = {
  '2018': {
    name: '9th Rota das Cortelhas',
    stats: ['120 riders', '≈ 40 km'],
    body: [
      { type: 'p', text: 'On 22 April 2018 the Associação Desportiva e Recreativa do Loureiro held the 9th edition of the Rota das Cortelhas.' },
      {
        type: 'p',
        text: 'The race brought together 120 riders, who rode the trails around the village of Loureiro on a single course of about 40 km, making the most of the many country paths, and enjoyed an excellent morning of mountain biking and, of course, the jeropiga and the warmth of the people of Loureiro.',
      },
      { type: 'h', text: 'Programme' },
      {
        type: 'facts',
        items: [
          ['21/04/2018', '5 pm – 9 pm — Collection of race numbers and gifts'],
          ['22/04/2018', '7.30 am – 9.15 am — Collection of race numbers and gifts · 9.15 am — Gathering · 9.30 am — Start · 12.30 pm — Lunch'],
        ],
      },
      { type: 'p', text: 'Prizes are given at the end, as soon as the podium of each category is complete.' },
      { type: 'h', text: 'Prizes' },
      {
        type: 'facts',
        items: [
          [
            'Men',
            'Prizes for the top three in each category: Juniors (up to 18), Elite (19 to 29), Veterans A (30 to 39), Veterans B (40 to 49), Veterans C (over 50). Prizes for the top three overall. Free entry to the 2019 race for the overall men’s winner.',
          ],
          ['Women', 'Prizes for the top three. Free entry to the 2019 race for the winner.'],
          ['Entry', 'Men — 10 euros · Women — 7.50 euros · Lunch — 5 euros · Companions — 7 euros'],
        ],
      },
    ],
    results: [resultsLink(19)],
  },
  '2017': {
    name: '8th Rota das Cortelhas',
    stats: ['150 riders'],
    body: [
      { type: 'p', text: '150 riders came to Loureiro for another edition of the Rota das Cortelhas.' },
      { type: 'p', text: 'With the sun shining, the trails around Loureiro gave everyone a great morning of fun.' },
      { type: 'p', text: 'Congratulations to the winners, and we look forward to seeing you next year.' },
    ],
    results: [resultsLink(17)],
  },
  '2016': {
    name: '7th Rota das Cortelhas',
    stats: ['≈ 100 riders', '≈ 40 km'],
    body: [
      {
        type: 'p',
        text: 'On 8 May the Associação Desportiva e Recreativa do Loureiro will hold the 7th Rota das Cortelhas mountain bike raid. The race needs no introduction: it is held around the village of Loureiro, on a single course of about 40 km, making the most of the many country paths so that everyone can enjoy an excellent morning of mountain biking and, of course, the jeropiga and the warmth of the people of Loureiro.',
      },
      {
        type: 'p',
        text: 'About 100 riders took part in this edition, once again marked by rain, even though it was held a little later, on 8 May.',
      },
      {
        type: 'p',
        text: 'With some new trails and a course more concentrated around Loureiro, we think everyone enjoyed it, although for safety reasons the organisers removed the most dangerous part, taking the course along an asphalt alternative.',
      },
      { type: 'h', text: 'Programme' },
      {
        type: 'facts',
        items: [
          ['07/05/2016', '5 pm – 10 pm — Collection of race numbers and gifts'],
          ['08/05/2016', '7.30 am – 9.15 am — Collection of race numbers and gifts · 9.15 am — Gathering · 9.30 am — Start · 12.30 pm — Lunch'],
          [
            'Prizes',
            'Men: top three in each category (Juniors, Elite, Veterans A, B and C) and top three overall; free entry to the 2017 race for the winner. Women: top three; free entry to the 2017 race for the winner.',
          ],
          ['Entry', 'Men — 10 euros · Women — 7.50 euros · Lunch — 5 euros · Companions — 7 euros'],
        ],
      },
    ],
    results: [resultsLink(15), { label: 'Rules 2016', href: '/docs/btt/regulamento-2016.pdf' }],
  },
  '2015': {
    name: '6th Rota das Cortelhas MTB Raid',
    stats: ['150 riders', '36 km'],
    body: [
      { type: 'p', text: '150 riders lined up for another Rota das Cortelhas, held a little later this time, on 3 May.' },
      {
        type: 'p',
        text: 'The rain during the race and in the days before made this 6th edition a bit harder for the riders, on a faster course with fewer kilometres (36 km) and less climbing.',
      },
      { type: 'p', text: 'We hope everyone enjoyed it, and we count on you again next year.' },
    ],
    results: [resultsLink(14)],
  },
  '2014': {
    name: '5th Rota das Cortelhas MTB Raid',
    stats: ['≈ 130 riders', '42 km'],
    body: [
      {
        type: 'p',
        text: 'Another edition of the Rota das Cortelhas mountain bike race took place on 6 April. On the same course as the previous year, about 130 riders lined up at the start.',
      },
      {
        type: 'p',
        text: 'Very slippery ground, plenty of climbing and some rocky stretches were the challenges everyone faced to complete the 42 km course, on a sunny morning of mountain biking and good company.',
      },
      { type: 'p', text: 'Thank you for taking part, and congratulations to the winners.' },
      { type: 'img', src: '/img/btt/elevation-2014.webp', alt: 'Elevation profile of the 2014 course', caption: 'Elevation 2014' },
    ],
    results: [resultsLink(12)],
  },
  '2013': {
    name: '4th Rota das Cortelhas MTB Raid',
    stats: ['150 riders', '40 km'],
    body: [
      {
        type: 'p',
        text: 'Another edition of the Rota das Cortelhas mountain bike race, a 40 km raid sanctioned as an open race, with 150 riders taking part.',
      },
      { type: 'p', text: 'Our warmest thanks to everyone who helped organise the event, especially the Condeixa-a-Nova Volunteer Firefighters.' },
      { type: 'p', text: 'Thank you to all the riders, and congratulations to the winners.' },
    ],
    results: [
      { label: 'Overall results 2013', href: '/docs/btt/classificacao-2013.pdf' },
      { label: 'Programme 2013', href: '/docs/btt/programa-2013.pdf' },
      { label: 'Rules 2013', href: '/docs/btt/regulamento-2013.pdf' },
    ],
    photos: [{ label: 'Photos on Facebook', href: 'http://www.facebook.com/media/set/?set=a.508818479180599.1073741825.100001573547519&type=1' }],
  },
  '2012': {
    name: 'Rota das Cortelhas Marathon 2012',
    stats: ['Marathon 60 km', 'Half marathon 30 km'],
    body: [
      { type: 'p', text: 'Another edition of the Rota das Cortelhas mountain bike race took place on 22 April.' },
      {
        type: 'p',
        text: 'This year it became the Rota das Cortelhas Marathon, with two races, a 60 km Marathon and a 30 km Half Marathon, sanctioned as an open race.',
      },
      { type: 'p', text: 'Also, for the first time, prizes were given by category to the men.' },
      { type: 'p', text: 'Our warmest thanks to everyone who helped organise the event, especially the Condeixa-a-Nova Volunteer Firefighters.' },
      { type: 'p', text: 'Thank you to all the riders, and congratulations to the winners.' },
      { type: 'img', src: '/img/btt/elevation-60km.webp', alt: 'Elevation profile of the 60 km Marathon', caption: 'Elevation — 60 km Marathon' },
      { type: 'img', src: '/img/btt/elevation-30km.webp', alt: 'Elevation profile of the 30 km Half Marathon', caption: 'Elevation — 30 km Half Marathon' },
    ],
    results: [
      { label: 'Overall results — 60 km Marathon', href: '/docs/btt/classificacao-2012-maratona-60km.pdf' },
      { label: 'Overall results — 30 km Half Marathon', href: '/docs/btt/classificacao-2012-meia-maratona-30km.pdf' },
      { label: 'Prize winners', href: '/docs/btt/premiados-2012.pdf' },
      { label: 'Rules', href: '/docs/btt/regulamento.pdf' },
      { label: 'Consent form for minors', href: '/docs/btt/declaracao-menores.pdf' },
    ],
  },
  '2011': {
    name: '2nd Rota das Cortelhas',
    stats: ['25 km and 50 km'],
    body: [
      {
        type: 'p',
        text: 'For the 2nd year running, ADR Loureiro will organise the Rota das Cortelhas mountain bike raid on 10 April. This year the race changes a little, starting with its split into two marathons, one of about 50 km for the most daring and the other of about 25 km.',
      },
      { type: 'p', text: 'Another edition of the Rota das Cortelhas took place on 10 April.' },
      {
        type: 'p',
        text: 'This year the raid was split into two races, of 25 km and 50 km. The first 25 km were shared by both, with the 50 km riders passing the finish line before heading onto a different course to complete the 50 km.',
      },
      {
        type: 'p',
        text: 'Our warmest thanks to everyone who helped organise the event, especially the Condeixa-a-Nova Volunteer Firefighters and the Coimbra Sappers.',
      },
      { type: 'p', text: 'Thank you to all the riders, and congratulations to the winners.' },
      { type: 'h', text: 'Elevation' },
      {
        type: 'facts',
        items: [
          ['50 km', 'Height difference: 168 m (from 132 m to 300 m) · Total climb 1,096 m · Total descent 1,092 m'],
          ['25 km', 'Height difference: 132 m (from 132 m to 264 m) · Total climb 506 m · Total descent 508 m'],
        ],
      },
      { type: 'img', src: '/img/btt/elevation-2011-50km.webp', alt: 'Elevation profile of the 50 km course', caption: 'Elevation 50 km' },
      { type: 'img', src: '/img/btt/elevation-2011-25km.webp', alt: 'Elevation profile of the 25 km course', caption: 'Elevation 25 km' },
    ],
    results: [
      { label: 'Results 2011', href: '/docs/btt/classificacao-2011.pdf' },
      { label: 'Programme 2011', href: '/docs/btt/programa-2011.pdf' },
      { label: 'Rules 2011', href: '/docs/btt/regulamento-2011.pdf' },
    ],
  },
  '2010': {
    name: '1st Rota das Cortelhas MTB Raid',
    stats: ['95 riders', '40 km'],
    body: [
      {
        type: 'p',
        text: 'For the first time, the Rota das Cortelhas mountain bike raid will be held, and we hope it is the first of many, on the trails around Loureiro, which are simply spectacular for riding and for the growth of the sport.',
      },
      {
        type: 'p',
        text: 'The event takes place on 11-04-2010, with registration open from 7.30 to 9.20 am. Riders gather by the ADR Loureiro sports court, with the start at 9.30 am on a single 40 km course. Riders can expect a winding route that is still inviting for anyone who rides.',
      },
      {
        type: 'p',
        text: 'Entry is 10 € for men and 7.50 € for women, plus 5 € for lunch. Companions also pay 5 € for lunch. Included is everything you would expect: food stations, race number, gifts, insurance, showers, a bike wash area and plenty of friendliness.',
      },
      { type: 'h', text: 'How it went' },
      {
        type: 'p',
        text: 'The 1st Rota das Cortelhas mountain bike raid took place on 11 April, with 95 riders on the paths around Loureiro, on a fun and very sunny morning. Of the 95 riders, 76 finished the race: 73 men and 3 women.',
      },
      { type: 'p', text: 'The race started from Largo da Rua, with many people from Loureiro watching the first pedal strokes.' },
      {
        type: 'p',
        text: 'The organisers had the help of about 50 people, some keeping the asphalt stretches safe and others preparing the meals, making sure every rider was happy and showing that Loureiro knows how to welcome its visitors.',
      },
    ],
    results: [
      { label: 'Results 2010', href: '/docs/btt/classificacao-2010.pdf' },
      { label: 'List of entrants', href: '/docs/btt/inscritos-2010.pdf' },
    ],
  },
};

export const enduranceEn = {
  name: '3H Endurance ADR Loureiro',
  summary: 'The first mountain bike endurance race of ADR Loureiro: 3 hours, 62 race numbers.',
  stats: ['62 race numbers', '9.5 km'],
  body: [
    { type: 'p', text: 'On 17 November the first mountain bike endurance race took place, called the “3H Resistência ADR Loureiro” (3-hour endurance).' },
    {
      type: 'p',
      text: 'With 62 race numbers given out, the race ran from 2 pm to 5 pm, on a 9.5 km course with plenty of mud, which made it a tough one.',
    },
    {
      type: 'p',
      text: 'The race also closed the season and hosted the prize gala of the VITALIS / DIÁRIO DE COIMBRA OPEN XCM CUP.',
    },
    { type: 'img', src: '/img/btt/3h-endurance.webp', alt: 'Bruno Pereira at the end of the race', caption: 'Happy at the finish — Bruno Pereira, Castro BTT Mousinho Vale de Rãs' },
  ] as Block[],
  results: [{ label: '3H Endurance results', href: '/docs/btt/classificacao-3h-resistencia.pdf' }],
  photos: [{ label: 'Photos on Facebook', href: 'http://www.facebook.com/media/set/?set=a.437876462941468.106584.100001573547519&type=1' }],
};
