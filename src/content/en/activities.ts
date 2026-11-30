import type { Translation } from '../types';

// English versions of src/content/activities.ts, by slug. Images, galleries and
// documents are the same as in Portuguese; only the text changes.
export const activitiesEn: Record<string, Translation> = {
  '35-anos-da-adrl': {
    title: '35 Years of ADRL',
    summary: 'The Association celebrated 35 years (1980–2015).',
    body: [{ type: 'img', src: '/img/anniversary-35-years.webp', alt: 'ADR Loureiro — 35 years, 1980–2015', wide: true }],
  },
  '30-aniversario-da-adrl': {
    title: '30th Anniversary of ADRL',
    summary: 'A celebration dinner and a walk around Loureiro, on 13 and 14 November 2010.',
    body: [
      { type: 'p', text: 'The 30th anniversary of ADR Loureiro was celebrated on 13 and 14 November 2010, with the 2nd Walk on 14 November.' },
      {
        type: 'facts',
        items: [
          ['Saturday, 13th', '8.30 pm — Celebration dinner and a look back at the Association’s activities'],
          ['Sunday, 14th', '10 am — Walk around Loureiro'],
        ],
      },
      { type: 'img', src: '/img/anniversary-30-years.webp', alt: 'Poster for the 30th anniversary of ADR Loureiro, 13 and 14 November' },
    ],
  },
  'aniversario-da-adrl-2006': {
    title: 'ADRL Anniversary — 2006',
    summary: 'The Association’s anniversary party, on 18 and 19 November 2006.',
    body: [{ type: 'gallery', id: 'adrl-anniversary', title: 'ADRL anniversary' }],
  },
  petanca: {
    title: '1st Loureiro Pétanque Championship',
    summary: 'The 1st Loureiro Pétanque Championship brought 12 teams together on the ADRL football pitch.',
    body: [
      { type: 'p', text: 'The 1st Loureiro Pétanque Championship took place on 3 August.' },
      {
        type: 'p',
        text: 'Organised jointly by ADR Loureiro and the 2013 festival committee of Nossa Senhora das Neves, the championship ran all day on the ADRL football pitch, with 12 teams taking part.',
      },
      { type: 'p', text: 'Thank you to everyone who took part, and congratulations to the winners.' },
    ],
  },
  'campeonato-de-petanca-2011': {
    title: 'Pétanque “Doublettes” Championship 2011',
    summary: 'Team pétanque championship, Loureiro – Cernache – Coimbra, on 31 July 2011.',
    body: [{ type: 'img', src: '/img/petanque-2011-poster.webp', alt: 'Poster for the Pétanque “Doublettes” Championship, 31 July 2011' }],
  },
  'campeonato-de-petanque-2010': {
    title: 'Pétanque “Doublettes” Championship 2010',
    summary: 'Team pétanque championship, Loureiro – Cernache – Coimbra, on 7 August 2010.',
    body: [{ type: 'img', src: '/img/petanque-2011.webp', alt: 'Poster for the Pétanque “Doublettes” Championship, 7 August 2010' }],
  },
  'feira-de-gastronomia-2012': {
    title: '5th Cernache Food Fair',
    summary: 'ADRL at the 5th Cernache Food, Crafts and Local Produce Fair, on 1 and 2 September 2012.',
    body: [
      { type: 'p', text: 'Once again the Associação Desportiva e Recreativa do Loureiro will be at the 5th Cernache Food Fair, serving the best food in the region.' },
      { type: 'img', src: '/img/cernache-food-fair-5th.webp', alt: 'Poster for the 5th Cernache Food Fair' },
    ],
  },
  'feira-de-gastronomia-2010': {
    title: '3rd Cernache Food Fair',
    summary: 'A stall serving the best food in the region, and the traditional toys exhibition at the Mill Museum.',
    body: [
      { type: 'p', text: 'The 3rd Cernache Food Fair took place last weekend, on 11 and 12 September.' },
      {
        type: 'p',
        text: 'As always, the Associação Desportiva e Recreativa do Loureiro was there too, with a stall serving the best food in the region.',
      },
      { type: 'p', text: 'Our Association’s exhibition of TRADITIONAL TOYS was on show at the Mill Museum (Museu do Moinho).' },
      {
        type: 'p',
        text: 'Entertainment came from the parish folk dance groups: Rancho Folclórico e Etnográfico Moleirinhas de Casconha, Rancho Típico de Vila Nova and the folk group “Os Camponeses de Vila Nova”.',
      },
      { type: 'p', text: 'A fine initiative by the Cernache Parish Council, which is now part of the yearly calendar of events.' },
      { type: 'img', src: '/img/cernache-food-fair-2010.webp', alt: 'The ADR Loureiro stall at the 2010 Food Fair' },
    ],
  },
  'feira-de-gastronomia-2009': {
    title: '2nd Cernache Food Fair',
    summary: 'The 2nd Food, Crafts and Local Produce Fair of the parish of Cernache.',
    body: [
      {
        type: 'p',
        text: 'The 2nd food, crafts and local produce fair of the parish of Cernache took place last weekend, on 12 and 13 September.',
      },
      {
        type: 'p',
        text: 'As always, the Associação Desportiva e Recreativa do Loureiro was there too, with a stall serving the best food in the region.',
      },
      {
        type: 'p',
        text: 'Entertainment came from the Rancho Folclórico de Meãs do Campo and the Rancho Folclórico e Etnográfico Moleirinhas de Casconha, who recreated an evening on the threshing floor, with the traditional corn husking.',
      },
      {
        type: 'p',
        text: 'The group Gente D’Alma Portuguesa brought more music to the grounds, and the party went on into the night, with an open-air disco to the delight of the youngest.',
      },
      {
        type: 'p',
        text: 'Also performing were the Rancho Típico de Vila Nova, the folk group “Os Camponeses de Vila Nova” and a local band, the Double.',
      },
      { type: 'img', src: '/img/cernache-food-fair-1.webp', alt: 'The ADR Loureiro team at the fair stall' },
      { type: 'img', src: '/img/cernache-food-fair-2.webp', alt: 'The ADR Loureiro team at the fair stall' },
    ],
  },
  'festa-de-natal-2011': {
    title: 'Christmas Party 2011',
    summary: 'The Loureiro theatre group performed the plays “Natal no país dos Sonhos” and “Manobras de TDT”.',
    body: [{ type: 'img', src: '/img/christmas-2011.webp', alt: 'Poster for the 2011 Christmas Party' }],
  },
  'festa-de-natal-2009': {
    title: 'Christmas Party 2009',
    summary: 'The Loureiro theatre group performed the plays “O Capuchinho Vermelho e o segredo de família” and “Os Ídolos do Rural”.',
    body: [{ type: 'img', src: '/img/christmas-2009.webp', alt: 'Poster for the 2009 Christmas Party' }],
  },
  'festa-de-natal-2008': {
    title: 'Christmas Party 2008',
    summary: 'The Association’s Christmas party, on Christmas Day 2008.',
    body: [{ type: 'gallery', id: 'christmas', title: 'Christmas Party 2008' }],
  },
  'festa-de-natal-2007': {
    title: 'Christmas Party 2007',
    summary: 'Theatre with “A Pimpinela” and “O Pai Natal foi de Férias”, and presents for the children.',
    body: [
      {
        type: 'p',
        text: 'On 25 December ADR Loureiro held another great Christmas party, with the Loureiro Theatre Group performing the plays “A Pimpinela” and “O Pai Natal foi de Férias” (Father Christmas Went on Holiday).',
      },
      { type: 'p', text: 'At the end, presents were given to all children under 10.' },
    ],
  },
  'caminhada-da-invebora': {
    title: '1st Invêbora Walk',
    summary: 'About 7 km of country paths around Loureiro, ending at the open-air lunch of the Invêbora pilgrimage.',
    body: [
      { type: 'p', text: 'On 13 June the 1st walk around Loureiro took place, as part of the Invêbora pilgrimage (Romaria da Invêbora).' },
      {
        type: 'p',
        text: 'About 7 kilometres of country paths, walked in great spirits and good company, finishing at Invêbora in time for the open-air lunch.',
      },
      { type: 'p', text: '2nd Walk on 14 November, during the celebrations of the 30th anniversary of ADR Loureiro.' },
      { type: 'gallery', id: 'walk-2010', title: 'Photos of the 1st walk' },
      { type: 'gallery', id: 'walk-2010-2', title: 'More photos of the 1st walk' },
    ],
  },
  'recolha-de-oleo': {
    title: 'Used Cooking Oil Collection',
    summary: 'Bring your used cooking oil to ADR Loureiro: it becomes biodiesel and a donation to AMI.',
    body: [
      { type: 'h', text: 'Why you shouldn’t throw away your used cooking oil' },
      { type: 'p', text: 'You may not know it, but cooking oil you no longer need can still help many people. So think twice before throwing it away.' },
      {
        type: 'p',
        text: 'Until now, most used oil in Portugal has been poured down the drain, and that is one of the worst mistakes you can make.',
      },
      {
        type: 'p',
        text: 'Once in the waste water system, oil pollutes and clogs the filters of the treatment plants, getting in the way of how they work.',
      },
      {
        type: 'p',
        text: 'By joining the Used Cooking Oil Collection project, you not only prevent water pollution but also turn the oil into biodiesel, a renewable source of energy that reduces CO2 emissions.',
      },
      { type: 'p', text: 'What’s more, every litre of oil becomes a donation to AMI, helping in the fight against social exclusion in Portugal.' },
      { type: 'p', text: 'Join the project. Bring your used cooking oil to ADR Loureiro.' },
      { type: 'img', src: '/img/cooking-oil-collection.webp', alt: 'Leaflet for the used cooking oil collection project' },
    ],
  },
  rvcc: {
    title: 'Recognition, Validation and Certification of Skills',
    summary: '27 adults certified with the 9th grade at the Loureiro school, and 5 with the 12th grade in 2010.',
    body: [
      {
        type: 'p',
        text: 'Today, 13 March 2008, was without doubt an important day for everyone who took part in the Recognition, Validation and Certification of Skills process (RVCC) at the Loureiro school.',
      },
      { type: 'p', text: 'It was the day their skills were officially recognised, with a certificate equivalent to the 9th grade of schooling.' },
      {
        type: 'p',
        text: 'The process began in June 2007, under an agreement between the Escola Profissional e Tecnológica do Sicó and the Associação Desportiva e Recreativa do Loureiro. It started with 36 candidates, most of them living in Loureiro, but some also from Telhadela, Torre de Bera and Lousã.',
      },
      {
        type: 'p',
        text: 'The 36 candidates formed two groups of 18, and 27 made it to the end, 11 from one group and 16 from the other. Everyone who completed the process had their skills validated.',
      },
      {
        type: 'p',
        text: 'On 16 July 2010, the panel for the 12th-grade candidates took place, and the 5 candidates who presented themselves had their secondary-level skills validated.',
      },
      { type: 'gallery', id: 'rvcc', title: 'Day of the final presentation' },
    ],
  },
  'contrato-programa': {
    title: 'Signing of the Programme Contract',
    summary: 'Measure 1 — Phase 4 “Health and Safety in Sports Facilities”.',
    body: [
      { type: 'h', text: 'Measure 1 — Phase 4 “Health and Safety in Sports Facilities”' },
      { type: 'p', text: 'The ceremony took place at the Civil Government of Guarda on 6 July 2009.' },
      {
        type: 'p',
        text: 'Measure 1 — Health and Safety in Sports Facilities, promoted by the Secretary of State for Youth and Sport and run by the Instituto do Desporto de Portugal, puts the health and safety of athletes first and supports improvement works on the facilities of sports clubs and associations.',
      },
      {
        type: 'p',
        text: 'In this 4th phase, several sports clubs and associations in the Centre region received support, among them the Associação Desportiva e Recreativa do Loureiro.',
      },
      { type: 'gallery', id: 'idp-contract', title: 'The ceremony' },
    ],
  },
  'campeonato-de-sueca': {
    title: 'Sueca Tournament',
    summary: 'Sueca card game tournament and championship in Loureiro, on 14 November 2009.',
    body: [{ type: 'img', src: '/img/sueca-tournament-2009.webp', alt: 'Poster for the Loureiro Sueca Tournament, 14 November 2009' }],
  },
  paintball: {
    title: 'Paintball in the Abandoned Village',
    summary: 'Sunday 19 July 2009, at Invêbora, 1 km from Loureiro.',
    body: [
      { type: 'h', text: 'Sunday 19 July 2009' },
      {
        type: 'p',
        text: 'At Invêbora, 1 km from Loureiro, we enjoyed the setting of the Abandoned Village, with about 10 empty houses. This typical mountain village is the ideal place for experienced paintball players.',
      },
      {
        type: 'facts',
        items: [
          ['Price', '18 euros per person / 200 balls'],
          ['Includes', 'Semi-automatic marker, mask, neck guard, chest protector, sweatshirt and 200 balls'],
          ['Meeting point', '9.30 am at Invêbora'],
          ['Sign-up', 'At the Association. A minimum of 16 participants is needed.'],
        ],
      },
      { type: 'gallery', id: 'paintball', title: 'Paintball' },
    ],
  },
  'futebol-5': {
    title: 'Five-a-side Football Lightning Tournament',
    summary: '30 and 31 May 2009, at the A.D.R.L. Sports Park.',
    body: [
      {
        type: 'facts',
        items: [
          ['Dates', '30 and 31 May 2009'],
          ['Venue', 'A.D.R.L. Sports Park'],
          ['Prizes', '1st place 250 euros · 2nd place 125 euros · Other teams: trophies'],
          ['Entry fee', '80 € + 20 € deposit'],
          ['Draw', '29/05/09 at 10 pm at the A.D.R.L. headquarters'],
          ['Organisers', 'Nª Sª das Neves 2009 Festival Committee and A.D.R. Loureiro'],
        ],
      },
    ],
  },
  'torneio-de-futebol-5-2007': {
    title: 'Five-a-side Football Tournament — 2007',
    summary: 'The five-a-side football tournament at the ADRL Sports Park, in June 2007.',
    body: [{ type: 'gallery', id: 'five-a-side', title: 'Five-a-side football tournament' }],
  },
  'loureiro-activo': {
    title: 'Loureiro Activo — Com Saúde 2008',
    summary: '110 people had free checks of blood pressure, blood sugar and body mass index.',
    body: [
      {
        type: 'p',
        text: 'As part of the 14th anniversary of the Loureiro Fair and Market, on 27 July the Associação Desportiva e Recreativa do Loureiro held the “Loureiro Activo — Com Saúde” (Active Loureiro — Healthy) project, offering everyone interested free checks of:',
      },
      { type: 'list', items: ['Blood pressure', 'Blood sugar (diabetes)', 'Body mass index'] },
      { type: 'p', text: '110 people were seen during the day.' },
      { type: 'img', src: '/img/loureiro-activo-chart-1.webp', alt: 'Chart: 110 checks carried out, by age group' },
      { type: 'img', src: '/img/loureiro-activo-chart-2.webp', alt: 'Chart: body mass index by age group' },
      { type: 'img', src: '/img/loureiro-activo-chart-3.webp', alt: 'Chart: blood sugar by age group' },
      {
        type: 'p',
        text: 'Health professionals and members of ADR Loureiro took part, as they have done free of charge for several years.',
      },
      {
        type: 'p',
        text: 'Besides the checks themselves, they give people all the information needed to deal with any urgent situation, which unfortunately always comes up, and above all refer people to their family doctor as urgently as each case requires.',
      },
      {
        type: 'p',
        text: 'As an example, in the body mass assessment 42% of people had values considered “healthy”, 45% were overweight, 11% had values considered obese and only 2% had values considered underweight.',
      },
      {
        type: 'p',
        text: 'As for blood sugar and blood pressure, once the results were reviewed, people were referred to their family doctor whenever their values went beyond the recommended levels. Statistically, 19% of people had high blood sugar.',
      },
      { type: 'gallery', id: 'loureiro-activo', title: 'Loureiro Activo — Com Saúde' },
    ],
  },
  'loureiro-activo-2009': {
    title: 'Loureiro Activo — Com Saúde 2009',
    summary: 'Free checks of blood pressure, blood sugar and weight at the 15th anniversary of the Loureiro Fair and Market.',
    body: [
      {
        type: 'img',
        src: '/img/loureiro-activo-poster.webp',
        alt: 'Poster for Loureiro Activo — Com Saúde, 15th anniversary of the Fair and Market, 26 July 2009',
      },
    ],
  },
  'coro-misto': {
    title: 'University of Coimbra Mixed Choir',
    summary: 'A performance at the Loureiro Chapel, on 27 October, as part of the Tour of the Parishes.',
    body: [
      { type: 'h', text: 'Loureiro Chapel — 27 October' },
      {
        type: 'p',
        text: 'The University of Coimbra Mixed Choir was founded in 1956 and is one of the seven autonomous bodies of the Associação Académica de Coimbra.',
      },
      {
        type: 'p',
        text: 'It is the oldest mixed choir still active in the University, and its first artistic director was Prof. Raposo Marques. The work of Maestro Adelino Martins, artistic director for 25 years, also deserves a mention.',
      },
      { type: 'p', text: 'Today the choir has about 70 members, students of the city’s various faculties and institutes.' },
      {
        type: 'p',
        text: 'On 27 October it performed at the Loureiro Chapel, as part of the Coimbra City Council programme “Périplo pelas Freguesias” (Tour of the Parishes).',
      },
    ],
  },
  'dia-da-crianca': {
    title: 'Children’s Day',
    summary: 'A morning full of joy and fun for the children of our village.',
    body: [
      { type: 'p', text: 'Come and celebrate another Children’s Day with us! Next Sunday, the 15th, from 9 am at ADR Loureiro.' },
      { type: 'gallery', id: 'childrens-day', title: 'Children’s Day' },
    ],
  },
  'festa-sao-sebastiao': {
    title: 'Festival in honour of Saint Sebastian the Martyr',
    summary: 'Programme of the Loureiro festival in honour of Saint Sebastian.',
    body: [{ type: 'img', src: '/img/sao-sebastiao-festival.webp', alt: 'Programme of the festival in honour of Saint Sebastian the Martyr, Loureiro' }],
  },
  'maratona-btt-cidade-de-coimbra-2014': {
    title: '2nd City of Coimbra MTB Marathon',
    summary: 'A regional mountain bike race promoted by ADRL and the Lobos da Serra.',
    body: [{ type: 'img', src: '/img/coimbra-mtb-marathon-2014.webp', alt: 'Poster for the 2nd City of Coimbra MTB Marathon, 11 May 2014' }],
  },
  'maratona-btt-cidade-de-coimbra-2013': {
    title: 'City of Coimbra MTB Marathon',
    summary: '1st round of the Centre Regional XCM Cup, with the support of ADRL.',
    body: [{ type: 'img', src: '/img/coimbra-mtb-marathon-2013.webp', alt: 'Poster for the City of Coimbra MTB Marathon, 24 March 2013' }],
  },
};
